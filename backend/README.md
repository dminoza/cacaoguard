# CacaoGuard detection backend

Runs on the laptop during a flight. It does four things:

- reads the drone camera from the Pi's mission-control server (`/video.mjpg`) and the telemetry (`/api/state`);
- runs the YOLO cacao model on the newest frame;
- streams the annotated video, the detections and the telemetry to the CacaoGuard app;
- stores scans with geotagged findings in `data/`;
- serves the **CacaoGuard web app** at `http://<laptop-ip>:8000/` (files in `static/`).

```
Pi: udpcam -> mission_control :8080 ──> this backend :8000 (YOLO) ──WebSocket──> CacaoGuard app
```

It only **reads** from the drone. Flying stays in the mission-control page and on the transmitter. It asks for
telemetry with `watch=0`, so it never counts as an open browser for the Pi's 5 s "no browser → LAND" safety.
That needs the updated `pi/mission_control/server.py` on the Pi (`pi/deploy.sh`).

## Setup (once)

```
cd cacaoguard_backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # then set MODEL_PATH, and PI_URL if needed
```

## Run

```
uvicorn main:app --host 0.0.0.0 --port 8000
```

`--host 0.0.0.0` lets a phone on the same Wi-Fi/hotspot reach it at `http://<laptop-ip>:8000`.

**Testing without the drone:**

```
SOURCE=webcam uvicorn main:app --port 8000
SOURCE=~/Videos/cacao.mp4 MODEL_PATH=~/models/best.pt uvicorn main:app --port 8000
```

| Check | URL |
|---|---|
| **Web app** (Dashboard, Live, Scans, Map) | `http://localhost:8000/` |
| Status (model loaded, video live, classes, errors) | `http://localhost:8000/health` |
| Annotated video in a browser | `http://localhost:8000/video/annotated.mjpg` |

## Flight day (laptop + drone hotspot)

1. Power the drone. On the laptop, join the **PiDrone-Setup** Wi-Fi (the drone's Pi).
2. Double-click **Start CacaoGuard.command** in the DRONE folder (or run `./start.sh` here). It prints the addresses,
   checks the Pi is reachable and keeps the Mac awake. Close the window to stop it.
3. Laptop: http://localhost:8002. Phones: join PiDrone-Setup and open the "Phones on the drone hotspot" address it
   prints (http://192.168.4.x:8002). Allow incoming connections for Python if macOS asks.
4. First time only: user menu > Drones > Edit Drone 1: address `http://192.168.4.1:8080` and the Pi's access key
   (`cat ~/drone/pi/mission_control/access_key` on the Pi, or the line the Pi installer printed).

Port 8002 because 8000 is used by another project on this Mac (`PORT=8003 ./start.sh` for another port).
On the hotspot there is no internet. The map still works:
- Leaflet is bundled in `static/vendor/leaflet`.
- Satellite tiles come through this server, which saves every tile it serves in `data/tiles`.
- Before going to the field, open the Map tab **with internet**, zoom to your farm and press
  **Save area for offline** (operators and up). The limit is 2,500 tiles, about a farm; the imagery's terms don't allow bulk downloads.
- Places you never viewed or saved show blank on the hotspot.
Settings are in `.env`; the detection model goes in `MODEL_PATH` (blank = video, GPS and scans without detection).

## Several drones

The backend can run any number of drones at once. Each drone is one Raspberry Pi running mission control
(`pi/mission_control`) with its own address and access key; each gets its own live video, telemetry, scans and
waypoint missions. All drones share one detection model (one copy in memory; frames take turns, so with more
drones each one is analysed a little less often).

- **Add a drone:** an admin opens Drones (web: user menu > Drones; phone: Profile > Manage drones) and enters a
  name, the Pi's address (e.g. `http://192.168.1.51:8080`) and its access key (`pi/mission_control/access_key` on
  that Pi). Edit changes the address or key; the drone reconnects. Remove stops its running scan; its past scans stay.
- **Network:** every Pi and this laptop must be on the same Wi-Fi (a router or one phone hotspot). Each Pi's own
  hotspot (192.168.4.1) can't be used with more than one drone, because the laptop can join only one of them.
- **Which drone:** the web header has a drone picker (Live and Map follow it); the phone's Monitoring has drone chips.
  The dashboards list every drone with its state; the Map shows the other drones in grey.
- **First start:** with no drones yet, "Drone 1" is made from `PI_URL`, `PI_KEY` and `SOURCE` in `.env`, and
  earlier scans belong to it. After that, `.env` no longer changes the drones; use Drones.
- **API:** `GET /drones` (status of every drone), `POST /drones`, `PATCH /drones/{id}`, `DELETE /drones/{id}` (admins).
  The drone routes (`/ws/live`, `/mission*`, `/video/annotated.mjpg`, `/health`) take `?drone=<id>`; `POST /scans`
  takes `"drone"`; `GET /scans?drone=<id>` filters. Without it they use the first drone. Scans carry `drone_id`
  and `drone_name`. The access key is never sent to the apps.

## Web app

The same backend serves a browser version of the CacaoGuard app at `/`. It uses the same API as the mobile app:

- **Dashboard**: total scans, pods recorded, unhealthy pods, pod-health %, recent scans (healthy/unhealthy bars),
  the latest scan by class, and drone status.
- **Live**: annotated drone video, pods in view now, start/stop a scan, telemetry, latest unhealthy pod snapshots.
- **Scans**: scan history; per scan the findings table (filter all/unhealthy/healthy), snapshots, CSV download,
  "Show on map".
- **Map**: satellite map with a scan's findings (green healthy, red unhealthy), click-to-add waypoint mission planner,
  live drone position and trail, a live video thumbnail, and Start / Hold / Resume / Return home / Land.

## Sign-in and roles

Every page and API call needs a sign-in (the same accounts on the web app and the mobile app). Roles, each
including the ones below it:

| Role | Can |
|---|---|
| viewer, farmer | watch: dashboard, live video, scans, map (mobile: home, scan history, reports) |
| operator | + start/stop scans, send missions and flight commands (mobile: the Monitor/Farm/Reports layout) |
| admin | + manage viewer, farmer and operator accounts (Users) |
| superadmin | + manage admin and superadmin accounts |

- The first start with no accounts creates `admin` (a superadmin). Its password is `ADMIN_PASSWORD` from `.env`,
  or a random one **printed once in the server log**. Sign in and change it (user menu > Change password).
- `.venv/bin/python seed.py` adds a `superadmin` and a `farmer` account with random passwords, printed once.
- Manage accounts on the web app (user menu > Users), in the mobile app (Profile > Manage users), or in the terminal:
  `python auth.py list | add NAME --role operator | passwd NAME | role NAME viewer | remove NAME`.
- Passwords are salted PBKDF2 hashes in `data/cacaoguard.db`. Five wrong passwords lock that user on that device for 5 minutes.
- The web app keeps the session in an HttpOnly cookie; the mobile app sends `Authorization: Bearer <token>`, and
  `?token=` on snapshot images and the live WebSocket.
- `AUTH_ENABLED=false` turns sign-in off (bench testing only: then anyone on the network can fly the drone).
The map tiles and the map library need internet; everything else works on the drone's local network.

## Model

- Set `MODEL_PATH` to your YOLO `.pt` or `.onnx`. The class names come from the model.
- By default, a class counts as healthy when its name contains "healthy". For other names, list them in
  `HEALTHY_CLASSES` (e.g. `HEALTHY_CLASSES=good_pod,ripe`). Every other class counts as not healthy.
- With no model, the video still streams, and the app shows "no model loaded".

## API

| | |
|---|---|
| `POST /auth/login`, `/auth/logout`, `GET /auth/me`, `POST /auth/password` | Sign-in (see above). `/users` (GET, POST, PATCH, DELETE) for admins. |
| `WS /ws/live` | About `INFER_FPS` JSON messages a second. Each has `frame` (base64 JPEG with boxes drawn), `detections`, `frame_status`, `telemetry`, `status`, `scan` (live totals) and `new_findings`. |
| `POST /scans` `{"farm": "..."}` | Start recording a scan. |
| `POST /scans/{id}/stop` | Stop it. |
| `GET /scans`, `GET /scans/{id}` | List scans; get one scan's totals and its findings (class, conf, healthy, lat/lon/alt, snapshot). |
| `GET /snapshots/{name}` | Cropped photo of an unhealthy finding. |
| `GET /mission` | Waypoint mission on the drone (`onboard`), the Pi's limits, pre-start `checks` and recent `messages`. Live progress is `telemetry.wp_current` over `/ws/live`. |
| `POST /mission` `{"alt", "speed", "end": "RTL"\|"LAND", "waypoints": [{"lat", "lon", "alt", "hold"}]}` | Upload a mission. Forwarded to the Pi mission control, which checks its distance/altitude limits and verifies the upload. |
| `POST /mission/read` | Read the mission back from the drone. |
| `POST /mission/command` `{"action"}` | `start`, `hold`, `resume`, `rtl` or `land`, forwarded to the Pi. Button flight (`takeoff`/`move`) is not exposed: the Pi lands those flights when no browser is watching, and this proxy doesn't count as one. |

**How findings are counted:** a pod is seen in many frames, so the same class inside one `DEDUP_METERS` GPS grid cell
counts once per scan. Without a 3D GPS fix, a class is recorded at most once every 3 s.
