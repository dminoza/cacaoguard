"""Scan sessions and geotagged findings in SQLite. Each drone can record its own scan at the same time.

While a scan runs, every detection is recorded. The same pod is seen in many frames, so a finding is
stored once per (class, ~DEDUP_METERS grid cell). Without GPS, a detection is stored at most once per
class every few seconds instead. Unhealthy findings get a cropped snapshot.
"""

import math
import sqlite3
import threading
import time
import uuid

import cv2

import config

SCHEMA = """
CREATE TABLE IF NOT EXISTS scans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    farm TEXT NOT NULL DEFAULT '',
    started REAL NOT NULL,
    ended REAL
);
CREATE TABLE IF NOT EXISTS findings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    scan_id INTEGER NOT NULL REFERENCES scans(id),
    t REAL NOT NULL,
    cls TEXT NOT NULL,
    conf REAL NOT NULL,
    healthy INTEGER NOT NULL,
    lat REAL, lon REAL, alt REAL,
    snapshot TEXT
);
CREATE INDEX IF NOT EXISTS findings_scan ON findings(scan_id);
"""

class _Active:
    """The running scan of one drone."""

    def __init__(self, scan_id):
        self.id = scan_id
        self.seen = {}       # dedup key -> time
        self.totals = {"findings": 0, "healthy": 0, "unhealthy": 0, "by_class": {}}


NO_GPS_INTERVAL = 3.0   # seconds between stored findings of one class when there is no GPS position


class ScanStore:
    def __init__(self, db_path=config.DB_PATH, snapshot_dir=config.SNAPSHOT_DIR):
        snapshot_dir.mkdir(parents=True, exist_ok=True)
        self.snapshot_dir = snapshot_dir
        self.db = sqlite3.connect(str(db_path), check_same_thread=False)
        self.db.row_factory = sqlite3.Row
        self.db.executescript(SCHEMA)
        # scans made before there were several drones belong to drone 1
        if "drone_id" not in {r["name"] for r in self.db.execute("PRAGMA table_info(scans)")}:
            self.db.execute("ALTER TABLE scans ADD COLUMN drone_id INTEGER NOT NULL DEFAULT 1")
            self.db.commit()
        self.lock = threading.Lock()
        self.active = {}      # drone id -> _Active
        # a scan left open by a crash is closed now
        with self.lock:
            self.db.execute("UPDATE scans SET ended = started WHERE ended IS NULL")
            self.db.commit()

    # ---- scan lifecycle -----------------------------------------------------------------
    def start(self, drone_id, farm=""):
        with self.lock:
            if drone_id in self.active:
                self._end_locked(drone_id)
            cur = self.db.execute("INSERT INTO scans (farm, started, drone_id) VALUES (?, ?, ?)",
                                  (farm, time.time(), drone_id))
            self.db.commit()
            self.active[drone_id] = _Active(cur.lastrowid)
            return cur.lastrowid

    def stop(self, scan_id):
        """Stop a running scan, whichever drone records it."""
        with self.lock:
            for drone_id, a in self.active.items():
                if a.id == scan_id:
                    self._end_locked(drone_id)
                    return True
            return False

    def stop_drone(self, drone_id):
        with self.lock:
            if drone_id in self.active:
                self._end_locked(drone_id)

    def _end_locked(self, drone_id):
        a = self.active.pop(drone_id)
        self.db.execute("UPDATE scans SET ended = ? WHERE id = ?", (time.time(), a.id))
        self.db.commit()

    def live(self, drone_id):
        with self.lock:
            a = self.active.get(drone_id)
            if a is None:
                return None
            return {"id": a.id, "totals": {**a.totals, "by_class": dict(a.totals["by_class"])}}

    def _active_ids(self):
        return {a.id for a in self.active.values()}

    # ---- recording ------------------------------------------------------------------------
    def record(self, drone_id, frame, detections, telem):
        """Store new findings for the active scan. Returns the findings just stored (for the live feed)."""
        if not detections:
            return []
        now = time.time()
        lat, lon, alt = telem.get("lat"), telem.get("lon"), telem.get("alt")
        has_gps = lat is not None and lon is not None and (telem.get("fix") or 0) >= 3
        new = []
        with self.lock:
            a = self.active.get(drone_id)
            if a is None:
                return []
            for d in detections:
                if has_gps:
                    key = (d["cls"],) + _cell(lat, lon)
                    if key in a.seen:
                        continue
                else:
                    key = (d["cls"], "nogps")
                    if now - a.seen.get(key, 0) < NO_GPS_INTERVAL:
                        continue
                a.seen[key] = now
                snap = None if d["healthy"] else self._save_crop(frame, d["box"])
                cur = self.db.execute(
                    "INSERT INTO findings (scan_id, t, cls, conf, healthy, lat, lon, alt, snapshot)"
                    " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (a.id, now, d["cls"], d["conf"], int(d["healthy"]),
                     lat if has_gps else None, lon if has_gps else None, alt, snap))
                t = a.totals
                t["findings"] += 1
                t["healthy" if d["healthy"] else "unhealthy"] += 1
                t["by_class"][d["cls"]] = t["by_class"].get(d["cls"], 0) + 1
                new.append(_finding_row(cur.lastrowid, a.id, now, d, lat if has_gps else None,
                                        lon if has_gps else None, alt, snap))
            if new:
                self.db.commit()
        return new

    def _save_crop(self, frame, box, pad=0.15):
        h, w = frame.shape[:2]
        x1, y1, x2, y2 = box
        px, py = int((x2 - x1) * pad), int((y2 - y1) * pad)
        crop = frame[max(0, y1 - py):min(h, y2 + py), max(0, x1 - px):min(w, x2 + px)]
        if crop.size == 0:
            return None
        name = "%s.jpg" % uuid.uuid4().hex
        cv2.imwrite(str(self.snapshot_dir / name), crop, [cv2.IMWRITE_JPEG_QUALITY, 85])
        return name

    # ---- reading --------------------------------------------------------------------------
    def list(self, drone_id=None):
        with self.lock:
            rows = self.db.execute(
                "SELECT s.id, s.farm, s.started, s.ended, s.drone_id,"
                " COUNT(f.id) AS findings,"
                " COALESCE(SUM(f.healthy), 0) AS healthy"
                " FROM scans s LEFT JOIN findings f ON f.scan_id = s.id"
                + (" WHERE s.drone_id = ?" if drone_id is not None else "") +
                " GROUP BY s.id ORDER BY s.started DESC", (() if drone_id is None else (drone_id,))).fetchall()
            active = self._active_ids()
        out = []
        for r in rows:
            d = dict(r)
            d["unhealthy"] = d["findings"] - d["healthy"]
            d["active"] = d["id"] in active
            out.append(d)
        return out

    def get(self, scan_id):
        with self.lock:
            scan = self.db.execute("SELECT * FROM scans WHERE id = ?", (scan_id,)).fetchone()
            if scan is None:
                return None
            rows = self.db.execute("SELECT * FROM findings WHERE scan_id = ? ORDER BY t", (scan_id,)).fetchall()
            active = scan_id in self._active_ids()
        findings = [dict(r, healthy=bool(r["healthy"])) for r in rows]
        by_class = {}
        for f in findings:
            by_class[f["cls"]] = by_class.get(f["cls"], 0) + 1
        healthy = sum(1 for f in findings if f["healthy"])
        return {**dict(scan), "active": active,
                "totals": {"findings": len(findings), "healthy": healthy,
                           "unhealthy": len(findings) - healthy, "by_class": by_class},
                "findings": findings}


def _cell(lat, lon):
    size = config.DEDUP_METERS
    y = lat * 111_320.0
    x = lon * 111_320.0 * math.cos(math.radians(lat))
    return int(math.floor(y / size)), int(math.floor(x / size))


def _finding_row(fid, scan_id, t, d, lat, lon, alt, snap):
    return {"id": fid, "scan_id": scan_id, "t": t, "cls": d["cls"], "conf": d["conf"],
            "healthy": d["healthy"], "lat": lat, "lon": lon, "alt": alt, "snapshot": snap}
