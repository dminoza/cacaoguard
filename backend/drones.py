"""The drones the backend works with, kept in the same SQLite file as the scans.

Each drone is one Raspberry Pi running mission control (pi/mission_control) with its own address and access key.
The first start with no drones adds "Drone 1" from .env (PI_URL, PI_KEY, SOURCE), so an existing setup keeps
working. Admins add, edit and remove drones in the web app (user menu > Drones) or the mobile app.

The access key never leaves the backend: the apps only see whether one is set.
"""

import sqlite3
import threading
import time

import config

SCHEMA = """
CREATE TABLE IF NOT EXISTS drones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE,
    pi_url TEXT NOT NULL,
    pi_key TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'pi',
    created REAL NOT NULL
);
"""


class DroneError(Exception):
    def __init__(self, status, detail):
        super().__init__(detail)
        self.status, self.detail = status, detail


def _clean(name, pi_url, source):
    name = (name or "").strip()
    if not (1 <= len(name) <= 40):
        raise DroneError(400, "drone name: 1-40 characters")
    pi_url = (pi_url or "").strip().rstrip("/")
    if pi_url and "://" not in pi_url:
        pi_url = "http://" + pi_url
    source = (source or "pi").strip() or "pi"
    if source == "pi" and not pi_url:
        raise DroneError(400, "give the Pi's address, e.g. http://192.168.1.50:8080")
    return name, pi_url, source


def public(row):
    """A drone as the apps see it: everything but the key."""
    d = dict(row)
    d["has_key"] = bool(d.pop("pi_key", ""))
    return d


class DroneStore:
    def __init__(self, db_path=config.DB_PATH):
        db_path.parent.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(str(db_path), check_same_thread=False)
        self.db.row_factory = sqlite3.Row
        self.db.executescript(SCHEMA)
        self.lock = threading.Lock()

    def ensure_default(self):
        """Add Drone 1 from .env when there are no drones yet."""
        with self.lock:
            if self.db.execute("SELECT COUNT(*) FROM drones").fetchone()[0]:
                return
            self.db.execute("INSERT INTO drones (name, pi_url, pi_key, source, created) VALUES (?, ?, ?, ?, ?)",
                            ("Drone 1", config.PI_URL, config.PI_KEY, config.SOURCE, time.time()))
            self.db.commit()

    def all(self):
        """Every drone, with its key (for the backend's own use)."""
        with self.lock:
            return [dict(r) for r in self.db.execute("SELECT * FROM drones ORDER BY id")]

    def get(self, drone_id):
        with self.lock:
            r = self.db.execute("SELECT * FROM drones WHERE id = ?", (drone_id,)).fetchone()
        return dict(r) if r else None

    def add(self, name, pi_url, pi_key="", source="pi"):
        name, pi_url, source = _clean(name, pi_url, source)
        with self.lock:
            try:
                cur = self.db.execute("INSERT INTO drones (name, pi_url, pi_key, source, created) VALUES (?, ?, ?, ?, ?)",
                                      (name, pi_url, (pi_key or "").strip(), source, time.time()))
                self.db.commit()
            except sqlite3.IntegrityError:
                self.db.rollback()   # or the failed insert keeps the database locked for the other connections
                raise DroneError(409, "there is already a drone called %s" % name)
        return self.get(cur.lastrowid)

    def update(self, drone_id, name=None, pi_url=None, pi_key=None, source=None):
        """Change a drone; a field left as None stays. pi_key "" clears the key."""
        old = self.get(drone_id)
        if old is None:
            raise DroneError(404, "no such drone")
        name, pi_url, source = _clean(old["name"] if name is None else name,
                                      old["pi_url"] if pi_url is None else pi_url,
                                      old["source"] if source is None else source)
        key = old["pi_key"] if pi_key is None else pi_key.strip()
        with self.lock:
            try:
                self.db.execute("UPDATE drones SET name = ?, pi_url = ?, pi_key = ?, source = ? WHERE id = ?",
                                (name, pi_url, key, source, drone_id))
                self.db.commit()
            except sqlite3.IntegrityError:
                self.db.rollback()   # or the failed insert keeps the database locked for the other connections
                raise DroneError(409, "there is already a drone called %s" % name)
        return self.get(drone_id)

    def remove(self, drone_id):
        with self.lock:
            if self.db.execute("SELECT COUNT(*) FROM drones").fetchone()[0] <= 1:
                raise DroneError(409, "keep at least one drone")
            if not self.db.execute("DELETE FROM drones WHERE id = ?", (drone_id,)).rowcount:
                raise DroneError(404, "no such drone")
            self.db.commit()
