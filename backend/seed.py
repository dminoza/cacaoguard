"""Seed the CacaoGuard accounts: a super admin and a farmer.

    .venv/bin/python seed.py                 creates "superadmin" and "farmer" if they don't exist
    .venv/bin/python seed.py --reset         also gives existing seeded accounts a new password
    .venv/bin/python seed.py --farmer NAME   a different farmer username (same for --superadmin)

Each new password is random and printed once: write it down, sign in, and change it (Settings or the user menu).
Run it while the server is running or stopped; it writes to the same database (DATA_DIR/cacaoguard.db).
"""

import argparse
import secrets

from auth import Auth

SEEDS = [("superadmin", "superadmin", "manages every account, including admins"),
         ("farmer", "farmer", "sees the live view, scans, reports and the map; no flying")]


def main():
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--superadmin", default="superadmin", help="username of the super admin")
    p.add_argument("--farmer", default="farmer", help="username of the farmer")
    p.add_argument("--reset", action="store_true", help="new password for seeded accounts that already exist")
    args = p.parse_args()
    names = {"superadmin": args.superadmin, "farmer": args.farmer}

    auth = Auth()
    print()
    made = False
    for key, role, what in SEEDS:
        name = names[key]
        found = auth.find(name)
        password = secrets.token_urlsafe(9)
        if found is None:
            auth.add_user(name, password, role)
            status = "created"
        elif args.reset:
            auth.set_password(found["id"], password)   # also signs them out everywhere
            status = "new password (was %s)" % found["role"] if found["role"] != role else "new password"
        else:
            print("  %-11s %-14s exists already (%s), left as is; --reset gives it a new password"
                  % (role, name, found["role"]))
            continue
        made = True
        print("  %-11s %-14s %s\n              password: %s\n              %s" % (role, name, status, password, what))
    if made:
        print("\nWrite the passwords down: they are not shown again. Change them after signing in.\n")


if __name__ == "__main__":
    main()
