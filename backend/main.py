"""CacaoGuard detection backend.

For every drone (drones.py), pulls the camera from its Pi, runs the YOLO cacao model on the newest frame, and
sends the annotated frame, the detections and the telemetry to the apps over a WebSocket. Scans store geotagged
findings. Drone-specific routes take ?drone=<id>; without it they use the first drone.

    uvicorn main:app --host 0.0.0.0 --port 8000
"""

import asyncio
import base64
import json
import threading
import time
from contextlib import asynccontextmanager

import cv2
from fastapi import Depends, FastAPI, HTTPException, Request, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

import config
from auth import ROLES, Auth, AuthError, assignable_roles, can_manage, role_at_least
from detector import Detector, annotate
from drones import DroneError, DroneStore, public
from scans import ScanStore
from sources import make_source
from telemetry import PiMission, PiMissionError, Telemetry
from tiles import MAX_ZOOM, TileCache


class Hub:
    """Hands the newest message to every connected WebSocket. Slow clients skip frames instead of lagging."""

    def __init__(self):
        self.queues = set()

    def publish(self, text):
        for q in list(self.queues):
            if q.full():
                try:
                    q.get_nowait()
                except asyncio.QueueEmpty:
                    pass
            q.put_nowait(text)


class DronePipeline:
    """One drone: its Pi's video and telemetry, detection on its newest frame, and its live WebSocket feed."""

    def __init__(self, drone, fleet, hub=None):
        self.drone = drone                  # row from DroneStore, with the key
        self.id = drone["id"]
        self.fleet = fleet
        src, url, key = drone["source"], drone["pi_url"], drone["pi_key"]
        self.source = make_source(src, url, key)
        self.telemetry = Telemetry(url, key, enabled=bool(url) and (bool(key) or src == "pi")).start()
        self.mission = PiMission(url, key)
        self.hub = hub or Hub()
        self.jpeg_lock = threading.Condition()
        self.jpeg, self.jpeg_seq = None, 0
        self.fps = 0.0
        self.infer_ms = 0.0
        self.stopped = False

    def start(self):
        threading.Thread(target=self._run, daemon=True, name="drone-%d" % self.id).start()
        return self

    def stop(self):
        self.stopped = True
        self.source.stop()
        self.telemetry.stop()

    def info(self):
        return {"id": self.id, "name": self.drone["name"]}

    def status(self):
        age = self.source.age()
        det = self.fleet.detector
        return {
            "drone": self.info(),
            "source": self.drone["source"],
            "video_live": age is not None and age < 3,
            "video_error": self.source.error,
            "model_loaded": det.loaded,
            "model_error": det.error,
            "classes": det.classes(),
            "telemetry_error": self.telemetry.error,
            "fps": round(self.fps, 1),
            "infer_ms": round(self.infer_ms),
        }

    def summary(self):
        """Short status for the drone list: what each drone is doing right now."""
        t = self.telemetry.latest()
        age = self.source.age()
        keep = ("pi_reachable", "link", "mode", "armed", "lat", "lon", "alt", "heading", "fix", "sats",
                "voltage", "battery_percent", "wp_current")
        return {**public(self.drone), "video_live": age is not None and age < 3,
                "telemetry": {k: t.get(k) for k in keep}, "scan": self.fleet.scans.live(self.id),
                "error": self.source.error if not (age is not None and age < 3) else self.telemetry.error}

    def _run(self):
        period = 1.0 / max(config.INFER_FPS, 0.5)
        last_seq, last_sent, frames, fps_t = -1, 0.0, 0, time.time()
        scans, det = self.fleet.scans, self.fleet.detector
        while not self.stopped:
            t0 = time.time()
            frame, seq = self.source.get()
            telem = self.telemetry.latest()
            msg = None
            if frame is not None and seq != last_seq:
                last_seq = seq
                ti = time.time()
                try:
                    with self.fleet.detect_lock:   # one model for every drone; YOLO is not thread-safe
                        detections = det.detect(frame)
                except Exception as e:
                    det.error = "detection failed: %s" % e
                    detections = []
                self.infer_ms = (time.time() - ti) * 1000
                new_findings = scans.record(self.id, frame, detections, telem)
                shown = annotate(frame, detections)
                ok, buf = cv2.imencode(".jpg", shown, [cv2.IMWRITE_JPEG_QUALITY, config.JPEG_QUALITY])
                if ok:
                    jpg = buf.tobytes()
                    with self.jpeg_lock:
                        self.jpeg, self.jpeg_seq = jpg, self.jpeg_seq + 1
                        self.jpeg_lock.notify_all()
                    unhealthy = sum(1 for d in detections if not d["healthy"])
                    h, w = frame.shape[:2]
                    msg = {
                        "type": "frame",
                        "t": time.time(),
                        "frame": base64.b64encode(jpg).decode("ascii"),
                        "width": w, "height": h,
                        "detections": detections,
                        "frame_status": "none" if not detections else "unhealthy" if unhealthy else "healthy",
                        "new_findings": new_findings,
                    }
                frames += 1
            elif time.time() - last_sent > 1.0:
                msg = {"type": "status", "t": time.time()}   # no new video: still send telemetry and errors
            if time.time() - fps_t >= 2.0:
                self.fps, frames, fps_t = frames / (time.time() - fps_t), 0, time.time()
            if msg is not None and not self.stopped:
                msg["drone"] = self.info()
                msg["telemetry"] = telem
                msg["status"] = self.status()
                msg["scan"] = scans.live(self.id)
                self.fleet.publish(self.hub, json.dumps(msg))
                last_sent = time.time()
            time.sleep(max(0.0, period - (time.time() - t0)))


class Fleet:
    """Every drone's pipeline. They share one detector (one model in memory) and one scan store."""

    def __init__(self):
        self.detector = Detector(config.MODEL_PATH, config.CONF_THRESHOLD, config.IMG_SIZE, config.DEVICE)
        self.detect_lock = threading.Lock()
        self.scans = ScanStore()
        self.store = DroneStore()
        self.pipes = {}
        self.lock = threading.Lock()
        self.loop = None

    def start(self, loop):
        self.loop = loop
        self.store.ensure_default()
        for d in self.store.all():
            self.pipes[d["id"]] = DronePipeline(d, self).start()

    def publish(self, hub, text):
        if self.loop is not None:
            self.loop.call_soon_threadsafe(hub.publish, text)

    def get(self, drone_id=None):
        """A drone's pipeline; no id = the first drone. 404 for an unknown drone."""
        with self.lock:
            if drone_id is None:
                if not self.pipes:
                    raise HTTPException(404, "no drones")
                return self.pipes[min(self.pipes)]
            p = self.pipes.get(drone_id)
        if p is None:
            raise HTTPException(404, "no drone %d" % drone_id)
        return p

    def list(self):
        with self.lock:
            pipes = [self.pipes[k] for k in sorted(self.pipes)]
        return [p.summary() for p in pipes]

    def names(self):
        with self.lock:
            return {k: p.drone["name"] for k, p in self.pipes.items()}

    def add(self, drone):
        p = DronePipeline(drone, self).start()
        with self.lock:
            self.pipes[drone["id"]] = p
        return p

    def restart(self, drone):
        """After an edit: new video/telemetry with the new address or key; open live feeds stay connected."""
        with self.lock:
            old = self.pipes.get(drone["id"])
        if old:
            old.stop()
        p = DronePipeline(drone, self, hub=old.hub if old else None).start()
        with self.lock:
            self.pipes[drone["id"]] = p
        return p

    def remove(self, drone_id):
        with self.lock:
            p = self.pipes.pop(drone_id, None)
        self.scans.stop_drone(drone_id)
        if p:
            p.stop()
            self.publish(p.hub, json.dumps({"type": "removed", "t": time.time(), "drone": p.info()}))


fleet = Fleet()
auth = Auth()
tiles = TileCache(config.DATA_DIR / "tiles")
COOKIE = "cg_session"


@asynccontextmanager
async def lifespan(app):
    if config.AUTH_ENABLED:
        password = auth.ensure_admin()
        if password:
            print("\n" + "=" * 64 + "\n CacaoGuard: created the first account\n   username: %s\n   password: %s\n"
                  " Sign in and change it (user menu > Change password).\n" % (config.ADMIN_USER, password)
                  + "=" * 64 + "\n", flush=True)
    else:
        print("CacaoGuard: AUTH_ENABLED=false, no sign-in required", flush=True)
    fleet.start(asyncio.get_running_loop())
    yield


app = FastAPI(title="CacaoGuard detection backend", lifespan=lifespan)
# the mobile app signs in with a bearer token, not cookies, so no credentials are allowed cross-origin
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

# the web app (static/): http://<laptop-ip>:8000/
STATIC_DIR = config.HERE / "static"
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/", include_in_schema=False)
def web_app():
    return FileResponse(STATIC_DIR / "index.html", headers={"Cache-Control": "no-cache"})


@app.exception_handler(AuthError)
@app.exception_handler(DroneError)
async def auth_error(request, e):
    return JSONResponse({"detail": e.detail}, status_code=e.status)


# ---- sign-in -----------------------------------------------------------------------------------------
# Roles (each includes the ones below): viewer = farmer (watch) < operator (scans, missions, flight commands)
# < admin (manages viewer/farmer/operator accounts) < superadmin (manages every account).
# The token comes from "Authorization: Bearer" (mobile app), the session cookie (web page),
# or ?token= (links opened without headers: snapshots, the MJPEG video, the live WebSocket).

OPEN_USER = {"id": 0, "username": "local", "role": "superadmin", "created": 0, "last_login": None}


def _token(request):
    h = request.headers.get("authorization", "")
    if h.lower().startswith("bearer "):
        return h[7:].strip()
    return request.cookies.get(COOKIE) or request.query_params.get("token") or ""


def _user(request):
    if not config.AUTH_ENABLED:
        return OPEN_USER
    return auth.user_for_token(_token(request))


def need(role):
    def dep(request: Request):
        user = _user(request)
        if user is None:
            raise HTTPException(401, "sign in first")
        if not role_at_least(user["role"], role):
            raise HTTPException(403, "your account (%s) can't do this; it needs %s" % (user["role"], role))
        return user
    return dep


viewer, operator, admin = Depends(need("viewer")), Depends(need("operator")), Depends(need("admin"))


class Login(BaseModel):
    username: str
    password: str
    client: str = ""


class PasswordChange(BaseModel):
    current: str
    new: str


class NewUser(BaseModel):
    username: str
    password: str
    role: str = "operator"


class UserUpdate(BaseModel):
    role: str | None = None
    password: str | None = None


@app.post("/auth/login")
def login(body: Login, request: Request):
    if not config.AUTH_ENABLED:
        return {"token": "", "user": OPEN_USER, "auth": False}
    ip = request.client.host if request.client else ""
    token, user = auth.login(body.username, body.password, ip, body.client or request.headers.get("user-agent", ""))
    resp = JSONResponse({"token": token, "user": user, "auth": True})
    resp.set_cookie(COOKIE, token, max_age=int(config.SESSION_DAYS * 86400), httponly=True, samesite="strict",
                    secure=request.url.scheme == "https")
    return resp


@app.post("/auth/logout")
def logout(request: Request):
    token = _token(request)
    if token and config.AUTH_ENABLED:
        auth.logout(token)
    resp = JSONResponse({"ok": True})
    resp.delete_cookie(COOKIE)
    return resp


@app.get("/auth/me")
def me(user=viewer):
    return {"user": user, "auth": config.AUTH_ENABLED, "roles": ROLES, "assignable_roles": assignable_roles(user)}


@app.post("/auth/password")
def change_password(body: PasswordChange, request: Request, user=viewer):
    if not config.AUTH_ENABLED:
        raise HTTPException(400, "sign-in is turned off (AUTH_ENABLED=false)")
    auth.change_password(user, body.current, body.new, _token(request))
    return {"ok": True}


@app.get("/users")
def list_users(user=admin):
    """Every account, with can_manage: whether you may change it (admins can't touch admins or superadmins)."""
    return [{**u, "can_manage": can_manage(user, u["role"]) and u["id"] != user["id"]} for u in auth.users()]


@app.post("/users")
def add_user(body: NewUser, user=admin):
    return auth.add_user(body.username, body.password, body.role, actor=user)


@app.patch("/users/{user_id}")
def update_user(user_id: int, body: UserUpdate, user=admin):
    if body.role is not None:
        if user_id == user["id"]:
            raise HTTPException(409, "you can't change your own role")
        auth.set_role(user_id, body.role, actor=user)
    if body.password:
        auth.set_password(user_id, body.password, actor=user)
    found = auth.get_user(user_id)
    if not found:
        raise HTTPException(404, "no such user")
    return found


@app.delete("/users/{user_id}")
def delete_user(user_id: int, user=admin):
    if user_id == user["id"]:
        raise HTTPException(409, "you can't remove your own account")
    auth.remove_user(user_id, actor=user)
    return {"ok": True}


@app.get("/health")
def health(request: Request, drone: int | None = None):
    """Without a sign-in only says the server is up (the app's connection test); signed in, the full status."""
    if _user(request) is None:
        return {"ok": True, "auth": True, "signed_in": False}
    p = fleet.get(drone)
    return {"ok": True, "auth": config.AUTH_ENABLED, "signed_in": True, **p.status(),
            "telemetry": p.telemetry.latest(), "scan": fleet.scans.live(p.id)}


# ---- drones ------------------------------------------------------------------------------------------------

class DroneIn(BaseModel):
    name: str
    pi_url: str = ""
    pi_key: str = ""
    source: str = "pi"


class DroneUpdate(BaseModel):
    name: str | None = None
    pi_url: str | None = None
    pi_key: str | None = None     # "" clears it; leave out to keep it
    source: str | None = None


@app.get("/drones")
def list_drones(user=viewer):
    """Every drone with what it is doing now (video, link, mode, position, battery, running scan)."""
    return fleet.list()


@app.post("/drones")
def add_drone(body: DroneIn, user=admin):
    d = fleet.store.add(body.name, body.pi_url, body.pi_key, body.source)
    return fleet.add(d).summary()


@app.patch("/drones/{drone_id}")
def update_drone(drone_id: int, body: DroneUpdate, user=admin):
    d = fleet.store.update(drone_id, body.name, body.pi_url, body.pi_key, body.source)
    return fleet.restart(d).summary()


@app.delete("/drones/{drone_id}")
def delete_drone(drone_id: int, user=admin):
    """Remove a drone (its running scan is stopped). Its past scans stay."""
    fleet.store.remove(drone_id)
    fleet.remove(drone_id)
    return {"ok": True}


@app.websocket("/ws/live")
async def ws_live(ws: WebSocket):
    await ws.accept()   # accept first: a close before accept reaches the client as a failed handshake, not 4401
    if _user(ws) is None:
        await ws.close(code=4401, reason="sign in first")
        return
    try:
        p = fleet.get(int(ws.query_params["drone"]) if ws.query_params.get("drone") else None)
    except (HTTPException, ValueError):
        await ws.close(code=4404, reason="no such drone")
        return
    hub = p.hub
    q = asyncio.Queue(maxsize=1)
    hub.queues.add(q)
    token, checked = _token(ws), time.time()
    try:
        while True:
            await ws.send_text(await q.get())
            if config.AUTH_ENABLED and time.time() - checked > 10:   # signed out / password changed: drop it
                checked = time.time()
                if auth.user_for_token(token) is None:
                    await ws.close(code=4401, reason="signed out")
                    break
    except (WebSocketDisconnect, RuntimeError):
        pass
    finally:
        hub.queues.discard(q)


@app.get("/video/annotated.mjpg")
async def annotated_mjpeg(drone: int | None = None, user=viewer):
    did = fleet.get(drone).id

    async def frames():
        last = -1
        while True:
            try:
                p = fleet.get(did)    # follows the drone across edits
            except HTTPException:
                return
            with p.jpeg_lock:
                jpg, seq = p.jpeg, p.jpeg_seq
            if jpg is None or seq == last:
                await asyncio.sleep(0.03)
                continue
            last = seq
            yield b"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: %d\r\n\r\n" % len(jpg) + jpg + b"\r\n"

    return StreamingResponse(frames(), media_type="multipart/x-mixed-replace; boundary=frame",
                             headers={"Cache-Control": "no-store"})


class ScanStart(BaseModel):
    farm: str = ""
    drone: int | None = None


def _with_drone(scan, names=None):
    names = names if names is not None else fleet.names()
    scan["drone_name"] = names.get(scan["drone_id"], "removed drone #%d" % scan["drone_id"])
    return scan


@app.post("/scans")
def start_scan(body: ScanStart, user=operator):
    p = fleet.get(body.drone)
    scan_id = fleet.scans.start(p.id, body.farm.strip())
    return _with_drone(fleet.scans.get(scan_id))


@app.post("/scans/{scan_id}/stop")
def stop_scan(scan_id: int, user=operator):
    if not fleet.scans.stop(scan_id):
        raise HTTPException(409, "scan %d is not running" % scan_id)
    return _with_drone(fleet.scans.get(scan_id))


@app.get("/scans")
def list_scans(drone: int | None = None, user=viewer):
    """Every scan, newest first; ?drone=<id> for one drone's scans."""
    names = fleet.names()
    return [_with_drone(s, names) for s in fleet.scans.list(drone)]


@app.get("/scans/{scan_id}")
def get_scan(scan_id: int, user=viewer):
    scan = fleet.scans.get(scan_id)
    if scan is None:
        raise HTTPException(404, "no scan %d" % scan_id)
    return _with_drone(scan)


@app.get("/snapshots/{name}")
def snapshot(name: str, user=viewer):
    path = (config.SNAPSHOT_DIR / name).resolve()
    if path.parent != config.SNAPSHOT_DIR.resolve() or not path.is_file():
        raise HTTPException(404, "no such snapshot")
    return FileResponse(path, media_type="image/jpeg")


# ---- waypoint missions (forwarded to each drone's Pi mission-control server) ----------------------------

class Waypoint(BaseModel):
    lat: float
    lon: float
    alt: float
    hold: float = 0


class MissionPlan(BaseModel):
    alt: float
    speed: float
    end: str
    waypoints: list[Waypoint]


class MissionCommand(BaseModel):
    action: str


def _pi(p, call):
    try:
        call(p.mission)
    except PiMissionError as e:
        raise HTTPException(e.status, e.detail)
    p.telemetry.fetch()   # fresh state, not the last 1 s poll
    return {**p.telemetry.mission(), "drone": p.info()}


@app.get("/mission")
def mission_state(drone: int | None = None, user=viewer):
    """Mission on the drone, pre-start checks and messages (telemetry incl. wp_current comes over /ws/live)."""
    p = fleet.get(drone)
    return {**p.telemetry.mission(), "drone": p.info()}


@app.post("/mission")
def mission_upload(plan: MissionPlan, drone: int | None = None, user=operator):
    """Upload a waypoint mission; the Pi checks its limits and verifies it by reading it back."""
    return _pi(fleet.get(drone), lambda m: m.upload(plan.model_dump()))


@app.post("/mission/read")
def mission_read(drone: int | None = None, user=operator):
    return _pi(fleet.get(drone), lambda m: m.read())


@app.post("/mission/command")
def mission_command(body: MissionCommand, drone: int | None = None, user=operator):
    return _pi(fleet.get(drone), lambda m: m.command(body.action))


# ---- offline map tiles: served from DATA_DIR/tiles, fetched and saved while there is internet ---------------

@app.get("/tiles/{z}/{x}/{y}.jpg", include_in_schema=False)
def tile(z: int, x: int, y: int):
    # no sign-in: <img> tiles from Leaflet, and satellite imagery is public anyway
    data = tiles.get(z, x, y)
    if data is None:
        return Response(status_code=404, headers={"Cache-Control": "no-store"})
    return Response(data, media_type="image/jpeg", headers={"Cache-Control": "public, max-age=604800"})


@app.get("/tiles/status")
def tiles_status(user=viewer):
    return tiles.stats()


class TileArea(BaseModel):
    south: float
    west: float
    north: float
    east: float
    zmin: int = 14
    zmax: int = MAX_ZOOM


@app.post("/tiles/prefetch")
def tiles_prefetch(body: TileArea, user=operator):
    if not (-85 <= body.south < body.north <= 85 and -180 <= body.west < body.east <= 180):
        raise HTTPException(400, "bad map area")
    try:
        total = tiles.prefetch(body.south, body.west, body.north, body.east, body.zmin, body.zmax)
    except ValueError as e:
        raise HTTPException(409, str(e))
    return {"total": total}
