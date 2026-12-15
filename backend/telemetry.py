"""Reads the drone's telemetry and waypoint-mission state from the Pi mission-control server.
Polling is read-only; mission uploads and commands go through PiMission (sent only when the app asks).

It always asks with watch=0 so that it does not count as an open browser for the Pi's
"no browser for 5 s -> LAND" safety during button flights.
"""

import threading
import time

import httpx


class Telemetry:
    def __init__(self, pi_url, key, enabled=True):
        self.url = "%s/api/state" % pi_url
        self.key = key
        self.enabled = enabled
        self._lock = threading.Lock()
        self._data = {}
        self._mission = {}
        self._time = 0.0
        self.error = None if enabled else "not reading the Pi (SOURCE is not pi)"
        self.stopped = False

    def start(self):
        if self.enabled:
            threading.Thread(target=self._run, daemon=True, name="telemetry").start()
        return self

    def stop(self):
        self.stopped = True

    def _run(self):
        with httpx.Client(timeout=3.0) as client:
            while not self.stopped:
                self.fetch(client)
                time.sleep(1.0)

    def fetch(self, client=None):
        """Read /api/state once and update the cached telemetry and mission (also called right after a
        mission upload or command, so the app sees the result without waiting for the next poll)."""
        if not self.enabled:
            return
        try:
            if client is None:
                r = httpx.get(self.url, params={"key": self.key, "watch": "0"}, timeout=3.0)
            else:
                r = client.get(self.url, params={"key": self.key, "watch": "0"})
            if r.status_code != 200:
                raise RuntimeError("Pi answered %d%s" % (r.status_code, " (wrong access key)" if r.status_code == 403 else ""))
            snap = r.json()
            s, b = snap.get("state", {}), snap.get("battery") or {}
            data = {
                "link": bool(s.get("link")),
                "lat": s.get("lat"), "lon": s.get("lon"),
                "alt": s.get("alt"), "heading": s.get("heading"),
                "groundspeed": s.get("groundspeed"),
                "mode": s.get("mode"), "armed": s.get("armed"),
                "fix": s.get("fix"), "sats": s.get("sats"),
                "voltage": s.get("voltage"),
                "battery_percent": b.get("remaining"),
                "battery_level": b.get("level"),
                "camera_live": bool((snap.get("camera") or {}).get("live")),
                "wp_current": s.get("wp_current"),
            }
            mission = {
                "onboard": snap.get("onboard"),
                "onboard_count": snap.get("onboard_count"),
                "limits": snap.get("limits"),
                "checks": snap.get("checks") or [],
                "messages": (snap.get("messages") or [])[-8:],
            }
            with self._lock:
                self._data, self._mission, self._time = data, mission, time.time()
            self.error = None
        except Exception as e:
            self.error = "Pi telemetry: %s" % e

    def latest(self):
        """The newest telemetry, plus 'pi_reachable' (answered in the last 3 s)."""
        with self._lock:
            data = dict(self._data)
            fresh = time.time() - self._time < 3
        data["pi_reachable"] = fresh
        if not fresh:
            data["link"] = False
            data["camera_live"] = False
        return data

    def mission(self):
        """The waypoint mission on the drone, the Pi's pre-start checks and recent messages."""
        with self._lock:
            mission = dict(self._mission)
            fresh = time.time() - self._time < 3
        return {"pi_reachable": fresh, "error": self.error, **mission}


# Mission actions the app may send. Button flight (takeoff/move/stop) is left out on purpose: the Pi lands
# the drone when no browser is watching during a button flight, and this proxy does not count as one.
MISSION_ACTIONS = {"start", "resume", "hold", "rtl", "land"}


class PiMissionError(Exception):
    def __init__(self, status, detail):
        super().__init__(detail)
        self.status, self.detail = status, detail


class PiMission:
    """Forwards waypoint-mission requests to the Pi mission-control server with its access key."""

    def __init__(self, pi_url, key):
        self.url, self.key = pi_url, key

    def _post(self, path, body):
        if not self.key:
            raise PiMissionError(503, "this drone has no Pi access key set (Drones > Edit)")
        try:
            # the Pi waits up to 40 s for the flight controller (uploads are verified by reading them back)
            r = httpx.post(self.url + path, json=body, headers={"X-Key": self.key}, timeout=60.0)
        except httpx.HTTPError as e:
            raise PiMissionError(502, "can't reach the Pi mission control: %s" % e)
        try:
            data = r.json()
        except ValueError:
            data = {}
        if r.status_code != 200:
            raise PiMissionError(r.status_code if r.status_code < 500 else 502,
                                 data.get("error") or "Pi answered %d" % r.status_code)
        return data

    def upload(self, plan):
        return self._post("/api/mission", plan)

    def read(self):
        return self._post("/api/mission/read", {})

    def command(self, action):
        if action not in MISSION_ACTIONS:
            raise PiMissionError(400, "unknown mission action %r" % action)
        return self._post("/api/command", {"action": action})
