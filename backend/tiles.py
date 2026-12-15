"""Satellite map tiles that keep working without internet.

The web map asks this server for /tiles/{z}/{x}/{y}.jpg instead of the imagery service. A tile on disk
(DATA_DIR/tiles) is served from there; otherwise it is fetched once from the service while there is internet,
saved, then served. So every area looked at with internet stays visible on the drone's hotspot, and
"Save this area for offline" (prefetch) saves a farm in advance.

Keep saved areas farm-sized: the imagery service's terms don't allow bulk downloading, hence MAX_PREFETCH.
"""

import math
import os
import threading
import time
from pathlib import Path

import httpx

UPSTREAM = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
MAX_ZOOM = 19           # the imagery's native maximum; the map zooms further by enlarging these
MAX_PREFETCH = 2500     # tiles per "save this area": a farm, not a province
OFFLINE_BACKOFF = 20    # seconds to stop trying the internet after a failed fetch (keeps the map fast offline)


def tile_range(south, west, north, east, z):
    """x and y tile ranges covering a lat/lon box at zoom z (web mercator)."""
    n = 2 ** z

    def xy(lat, lon):
        lat = max(-85.05, min(85.05, lat))
        x = int((lon + 180.0) / 360.0 * n)
        y = int((1.0 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2.0 * n)
        return min(n - 1, max(0, x)), min(n - 1, max(0, y))

    x0, y0 = xy(north, west)
    x1, y1 = xy(south, east)
    return range(x0, x1 + 1), range(y0, y1 + 1)


class TileCache:
    def __init__(self, folder):
        self.dir = Path(folder)
        self.dir.mkdir(parents=True, exist_ok=True)
        self.client = httpx.Client(timeout=5.0, headers={"User-Agent": "CacaoGuard offline map cache"})
        self.offline_until = 0.0
        self.lock = threading.Lock()
        self.job = {"running": False, "done": 0, "total": 0, "saved": 0, "failed": 0, "error": None}

    def path(self, z, x, y):
        return self.dir / str(z) / str(x) / ("%d.jpg" % y)

    @staticmethod
    def valid(z, x, y):
        return 0 <= z <= MAX_ZOOM and 0 <= x < 2 ** z and 0 <= y < 2 ** z

    def _fetch(self, z, x, y):
        """Download one tile and save it; returns its bytes, or None (no internet, no tile there)."""
        if time.time() < self.offline_until:
            return None
        try:
            r = self.client.get(UPSTREAM.format(z=z, x=x, y=y))
        except httpx.HTTPError:
            self.offline_until = time.time() + OFFLINE_BACKOFF
            return None
        if r.status_code != 200 or not r.headers.get("content-type", "").startswith("image/"):
            return None
        p = self.path(z, x, y)
        p.parent.mkdir(parents=True, exist_ok=True)
        tmp = p.with_suffix(".tmp%d" % threading.get_ident())
        tmp.write_bytes(r.content)
        os.replace(tmp, p)
        return r.content

    def get(self, z, x, y):
        if not self.valid(z, x, y):
            return None
        p = self.path(z, x, y)
        if p.exists():
            return p.read_bytes()
        return self._fetch(z, x, y)

    def stats(self):
        files = sum(1 for _ in self.dir.rglob("*.jpg"))
        size = sum(f.stat().st_size for f in self.dir.rglob("*.jpg"))
        return {"tiles": files, "mb": round(size / 1e6, 1), "job": dict(self.job),
                "online": time.time() >= self.offline_until}

    def count(self, south, west, north, east, zmin, zmax):
        total = 0
        for z in range(zmin, zmax + 1):
            xs, ys = tile_range(south, west, north, east, z)
            total += len(xs) * len(ys)
        return total

    def prefetch(self, south, west, north, east, zmin, zmax):
        """Start saving every tile of the box from zoom zmin to zmax in the background."""
        zmin, zmax = max(0, zmin), min(MAX_ZOOM, zmax)
        total = self.count(south, west, north, east, zmin, zmax)
        if total > MAX_PREFETCH:
            raise ValueError("that area is %d map tiles; zoom in to your farm (at most %d)" % (total, MAX_PREFETCH))
        with self.lock:
            if self.job["running"]:
                raise ValueError("already saving an area")
            self.job = {"running": True, "done": 0, "total": total, "saved": 0, "failed": 0, "error": None}
        self.offline_until = 0.0
        threading.Thread(target=self._prefetch, args=(south, west, north, east, zmin, zmax),
                         daemon=True, name="tile-prefetch").start()
        return total

    def _prefetch(self, south, west, north, east, zmin, zmax):
        job = self.job
        try:
            for z in range(zmin, zmax + 1):
                xs, ys = tile_range(south, west, north, east, z)
                for x in xs:
                    for y in ys:
                        if not self.path(z, x, y).exists():
                            if self._fetch(z, x, y) is not None:
                                job["saved"] += 1
                            else:
                                job["failed"] += 1
                                if time.time() < self.offline_until:
                                    job["error"] = "no internet: connect to a network with internet and try again"
                                    return
                            time.sleep(0.05)   # be gentle with the imagery service
                        job["done"] += 1
        finally:
            job["running"] = False
