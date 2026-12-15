"""User accounts and sign-in for the CacaoGuard server.

Accounts live in the same SQLite file as the scans. Passwords are stored as salted PBKDF2-SHA256 hashes; a
sign-in gives a random session token (only its SHA-256 is stored) that the web page keeps in an HttpOnly cookie
and the mobile app sends as "Authorization: Bearer <token>" (or ?token= on image/video/CSV links).

Roles, each including the ones below it:
    viewer      watch live video, scans, reports and the map
    farmer      the same, for the farm owner: sees the results of scans of their farm; no flying
    operator    + start/stop scans, send waypoint missions and flight commands
    admin       + manage viewer, farmer and operator accounts
    superadmin  + manage admin and superadmin accounts too

The first time the server starts with no accounts it creates "admin" (a superadmin) with ADMIN_PASSWORD from .env,
or a random password that it prints in the server log. seed.py adds a farmer and a superadmin account.
Manage accounts from the web page or the app (Users), or from the terminal:

    python auth.py list
    python auth.py add NAME --role operator      (asks for the password)
    python auth.py passwd NAME
    python auth.py role NAME viewer
    python auth.py remove NAME
"""

import hashlib
import hmac
import secrets
import sqlite3
import threading
import time

import config

ROLES = ["viewer", "farmer", "operator", "admin", "superadmin"]
LEVEL = {"viewer": 0, "farmer": 0, "operator": 1, "admin": 2, "superadmin": 3}
ITERATIONS = 200_000
MIN_PASSWORD = 8

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE COLLATE NOCASE,
    pw_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    created REAL NOT NULL,
    last_login REAL
);
CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created REAL NOT NULL,
    expires REAL NOT NULL,
    client TEXT
);
"""


class AuthError(Exception):
    def __init__(self, status, detail):
        super().__init__(detail)
        self.status, self.detail = status, detail


def hash_password(password):
    salt = secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)
    return "pbkdf2_sha256$%d$%s$%s" % (ITERATIONS, salt.hex(), dk.hex())


def verify_password(password, stored):
    try:
        algo, iters, salt, digest = stored.split("$")
        dk = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), int(iters))
    except (ValueError, TypeError):
        return False
    return algo == "pbkdf2_sha256" and hmac.compare_digest(dk.hex(), digest)


def _token_hash(token):
    return hashlib.sha256(token.encode()).hexdigest()


def role_at_least(role, needed):
    return role in LEVEL and LEVEL[role] >= LEVEL[needed]


def can_manage(actor, role):
    """May actor (a user dict, or None for the terminal) create/change/remove accounts with this role?"""
    if actor is None or actor["role"] == "superadmin":
        return True
    return actor["role"] == "admin" and LEVEL.get(role, 99) < LEVEL["admin"]


def assignable_roles(actor):
    return [r for r in ROLES if can_manage(actor, r)] if actor is None or role_at_least(actor["role"], "admin") else []


def _check_username(name):
    name = (name or "").strip()
    if not (2 <= len(name) <= 32) or not all(c.isalnum() or c in "._-" for c in name):
        raise AuthError(400, "username: 2-32 letters, digits, dot, dash or underscore")
    return name


def _check_password(pw):
    if len(pw or "") < MIN_PASSWORD:
        raise AuthError(400, "password must be at least %d characters" % MIN_PASSWORD)
    return pw


def _check_role(role):
    if role not in ROLES:
        raise AuthError(400, "role must be one of " + ", ".join(ROLES))
    return role


class Auth:
    def __init__(self, db_path=config.DB_PATH):
        db_path.parent.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(str(db_path), check_same_thread=False)
        self.db.row_factory = sqlite3.Row
        self.db.execute("PRAGMA foreign_keys = ON")
        self.db.executescript(SCHEMA)
        self.lock = threading.Lock()
        self.failures = {}          # (ip, username) -> [failure times], for slowing down password guessing

    # ---- accounts ----
    def ensure_admin(self):
        """Create the first admin when there are no accounts. Returns the generated password, if any."""
        with self.lock:
            if self.db.execute("SELECT COUNT(*) FROM users").fetchone()[0]:
                return None
        password = config.ADMIN_PASSWORD or secrets.token_urlsafe(9)
        self.add_user(config.ADMIN_USER, password, "superadmin", check_password=bool(config.ADMIN_PASSWORD))
        return None if config.ADMIN_PASSWORD else password

    def users(self):
        with self.lock:
            rows = self.db.execute("SELECT id, username, role, created, last_login FROM users ORDER BY id").fetchall()
        return [dict(r) for r in rows]

    def get_user(self, user_id):
        with self.lock:
            r = self.db.execute("SELECT id, username, role, created, last_login FROM users WHERE id = ?",
                                (user_id,)).fetchone()
        return dict(r) if r else None

    def find(self, username):
        with self.lock:
            r = self.db.execute("SELECT id, username, role, created, last_login FROM users WHERE username = ?",
                                (username.strip(),)).fetchone()
        return dict(r) if r else None

    def _guard(self, actor, role):
        if not can_manage(actor, role):
            raise AuthError(403, "only a superadmin can manage %s accounts" % role)

    def _role_of(self, user_id):
        r = self.db.execute("SELECT role FROM users WHERE id = ?", (user_id,)).fetchone()
        if not r:
            raise AuthError(404, "no such user")
        return r["role"]

    def _check_keeps_top(self, user_id, new_role=None):
        """Changing or removing this user must leave at least one superadmin (if there is one) and one admin+."""
        old = self._role_of(user_id)
        others = lambda roles: self.db.execute(
            "SELECT COUNT(*) FROM users WHERE id != ? AND role IN (%s)" % ",".join("?" * len(roles)),
            (user_id, *roles)).fetchone()[0]
        if old == "superadmin" and new_role != "superadmin" and not others(["superadmin"]):
            raise AuthError(409, "keep at least one superadmin")
        if LEVEL[old] >= LEVEL["admin"] and (new_role is None or LEVEL[new_role] < LEVEL["admin"]) \
                and not others(["admin", "superadmin"]):
            raise AuthError(409, "keep at least one admin")

    def add_user(self, username, password, role, check_password=True, actor=None):
        username = _check_username(username)
        if check_password:
            _check_password(password)
        _check_role(role)
        self._guard(actor, role)
        with self.lock:
            try:
                cur = self.db.execute("INSERT INTO users (username, pw_hash, role, created) VALUES (?, ?, ?, ?)",
                                      (username, hash_password(password), role, time.time()))
                self.db.commit()
            except sqlite3.IntegrityError:
                self.db.rollback()   # or the failed insert keeps the database locked for the other connections
                raise AuthError(409, "user %s already exists" % username)
        return self.get_user(cur.lastrowid)

    def set_role(self, user_id, role, actor=None):
        _check_role(role)
        with self.lock:
            self._guard(actor, self._role_of(user_id))
            self._guard(actor, role)
            self._check_keeps_top(user_id, role)
            self.db.execute("UPDATE users SET role = ? WHERE id = ?", (role, user_id))
            self.db.commit()
        return self.get_user(user_id)

    def set_password(self, user_id, password, keep_session=None, actor=None):
        """New password; signs the user out everywhere except keep_session (their current token)."""
        _check_password(password)
        with self.lock:
            self._guard(actor, self._role_of(user_id))
            if not self.db.execute("UPDATE users SET pw_hash = ? WHERE id = ?",
                                   (hash_password(password), user_id)).rowcount:
                raise AuthError(404, "no such user")
            keep = _token_hash(keep_session) if keep_session else ""
            self.db.execute("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?", (user_id, keep))
            self.db.commit()

    def change_password(self, user, current, new, token):
        with self.lock:
            r = self.db.execute("SELECT pw_hash FROM users WHERE id = ?", (user["id"],)).fetchone()
        if not r or not verify_password(current or "", r["pw_hash"]):
            raise AuthError(403, "current password is wrong")
        self.set_password(user["id"], new, keep_session=token)

    def remove_user(self, user_id, actor=None):
        with self.lock:
            self._guard(actor, self._role_of(user_id))
            self._check_keeps_top(user_id)
            self.db.execute("DELETE FROM sessions WHERE user_id = ?", (user_id,))
            self.db.execute("DELETE FROM users WHERE id = ?", (user_id,))
            self.db.commit()

    # ---- sessions ----
    def login(self, username, password, ip="", client=""):
        key = (ip, (username or "").strip().lower())
        now = time.time()
        recent = [t for t in self.failures.get(key, []) if now - t < config.LOGIN_LOCK_SECONDS]
        if len(recent) >= config.LOGIN_MAX_FAILURES:
            wait = int(config.LOGIN_LOCK_SECONDS - (now - recent[0])) + 1
            raise AuthError(429, "too many wrong passwords; try again in %d s" % wait)
        with self.lock:
            r = self.db.execute("SELECT * FROM users WHERE username = ?", ((username or "").strip(),)).fetchone()
        # verify against a dummy hash for unknown users so both cases take the same time
        ok = verify_password(password or "", r["pw_hash"] if r else _DUMMY_HASH) and r is not None
        if not ok:
            recent.append(now)
            self.failures[key] = recent
            raise AuthError(401, "wrong username or password")
        self.failures.pop(key, None)
        token = secrets.token_urlsafe(32)
        with self.lock:
            self.db.execute("DELETE FROM sessions WHERE expires < ?", (now,))
            self.db.execute("INSERT INTO sessions (token_hash, user_id, created, expires, client) VALUES (?, ?, ?, ?, ?)",
                            (_token_hash(token), r["id"], now, now + config.SESSION_DAYS * 86400, client[:120]))
            self.db.execute("UPDATE users SET last_login = ? WHERE id = ?", (now, r["id"]))
            self.db.commit()
        return token, self.get_user(r["id"])

    def user_for_token(self, token):
        if not token:
            return None
        with self.lock:
            r = self.db.execute(
                "SELECT u.id, u.username, u.role, u.created, u.last_login FROM sessions s JOIN users u ON u.id = s.user_id "
                "WHERE s.token_hash = ? AND s.expires > ?", (_token_hash(token), time.time())).fetchone()
        return dict(r) if r else None

    def logout(self, token):
        with self.lock:
            self.db.execute("DELETE FROM sessions WHERE token_hash = ?", (_token_hash(token),))
            self.db.commit()


_DUMMY_HASH = hash_password(secrets.token_hex(8))


def _cli():
    import argparse
    import getpass

    p = argparse.ArgumentParser(description="Manage CacaoGuard user accounts")
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list")
    a = sub.add_parser("add")
    a.add_argument("username")
    a.add_argument("--role", default="operator", choices=ROLES)
    sub.add_parser("passwd").add_argument("username")
    r = sub.add_parser("role")
    r.add_argument("username")
    r.add_argument("role", choices=ROLES)
    sub.add_parser("remove").add_argument("username")
    args = p.parse_args()

    auth = Auth()

    def ask():
        pw = getpass.getpass("Password: ")
        if pw != getpass.getpass("Again: "):
            raise SystemExit("passwords differ")
        return pw

    def user(name):
        u = auth.find(name)
        if not u:
            raise SystemExit("no user " + name)
        return u

    try:
        if args.cmd == "list":
            for u in auth.users():
                print("%-20s %-11s last sign-in %s" % (u["username"], u["role"],
                      time.strftime("%Y-%m-%d %H:%M", time.localtime(u["last_login"])) if u["last_login"] else "never"))
        elif args.cmd == "add":
            print("added", auth.add_user(args.username, ask(), args.role)["username"])
        elif args.cmd == "passwd":
            auth.set_password(user(args.username)["id"], ask())
            print("password changed; that user is signed out everywhere")
        elif args.cmd == "role":
            auth.set_role(user(args.username)["id"], args.role)
            print("done")
        elif args.cmd == "remove":
            auth.remove_user(user(args.username)["id"])
            print("removed")
    except AuthError as e:
        raise SystemExit(e.detail)


if __name__ == "__main__":
    _cli()
