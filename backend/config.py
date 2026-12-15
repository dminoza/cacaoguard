"""Settings, read from the environment and from .env next to this file (shell variables win)."""

import os
from pathlib import Path

HERE = Path(__file__).resolve().parent


def _load_env(path=HERE / ".env"):
    if not path.exists():
        return
    for line in path.read_text().splitlines():
        line = line.split(" #")[0].strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip("\"'"))


_load_env()


def _pi_key():
    key = os.environ.get("PI_KEY", "").strip()
    if key:
        return key
    # same folder layout as the drone project: ../pi/mission_control/access_key
    path = HERE.parent / "pi" / "mission_control" / "access_key"
    try:
        return path.read_text().strip()
    except OSError:
        return ""


# where the frames come from: "pi" (mission control's /video.mjpg), "webcam" / a camera number, or a video file
SOURCE = os.environ.get("SOURCE", "pi").strip()
PI_URL = os.environ.get("PI_URL", "http://raspberrypi.local:8080").rstrip("/")
PI_KEY = _pi_key()

MODEL_PATH = os.environ.get("MODEL_PATH", "").strip()
CONF_THRESHOLD = float(os.environ.get("CONF_THRESHOLD", "0.4"))
INFER_FPS = float(os.environ.get("INFER_FPS", "6"))
IMG_SIZE = int(os.environ.get("IMG_SIZE", "640"))
DEVICE = os.environ.get("DEVICE", "").strip()          # blank = mps on Apple silicon, else cpu
JPEG_QUALITY = int(os.environ.get("JPEG_QUALITY", "70"))

# class names that count as healthy; blank = any class whose name contains "healthy" (but not "unhealthy")
HEALTHY_CLASSES = {c.strip().lower() for c in os.environ.get("HEALTHY_CLASSES", "").split(",") if c.strip()}

# findings of the same class inside one grid cell of this size (metres) are counted once per scan
DEDUP_METERS = float(os.environ.get("DEDUP_METERS", "3"))

DATA_DIR = Path(os.environ.get("DATA_DIR", HERE / "data"))
SNAPSHOT_DIR = DATA_DIR / "snapshots"
DB_PATH = DATA_DIR / "cacaoguard.db"


def is_healthy(name: str) -> bool:
    n = name.strip().lower()
    if HEALTHY_CLASSES:
        return n in HEALTHY_CLASSES
    return "healthy" in n and "unhealthy" not in n and "not" not in n

# ---- sign-in ---------------------------------------------------------------------------------------
# false = no sign-in at all (bench testing only: anyone on the network could fly the drone)
AUTH_ENABLED = os.environ.get("AUTH_ENABLED", "true").strip().lower() in ("1", "true", "yes", "on")
# first account, created when there are none; blank password = a random one printed in the server log
ADMIN_USER = os.environ.get("ADMIN_USER", "admin").strip() or "admin"
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "").strip()
SESSION_DAYS = float(os.environ.get("SESSION_DAYS", "30"))
LOGIN_MAX_FAILURES = int(os.environ.get("LOGIN_MAX_FAILURES", "5"))     # wrong passwords per user and device ...
LOGIN_LOCK_SECONDS = float(os.environ.get("LOGIN_LOCK_SECONDS", "300"))  # ... within this time lock sign-in this long
