#!/usr/bin/env bash
# Start CacaoGuard on this laptop: web app + detection, for the drone on the Pi hotspot.
#   ./start.sh            (or double-click "Start CacaoGuard.command" in the DRONE folder)
# Stop it with Ctrl-C or by closing the window. The laptop is kept awake while it runs.
set -uo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-8002}"      # 8000 is used by another project on this Mac

[[ -x .venv/bin/uvicorn ]] || { echo "Missing .venv: python3 -m venv .venv && .venv/bin/pip install -r requirements.txt"; exit 1; }
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN > /dev/null 2>&1; then
    echo "Port $PORT is already in use. Is CacaoGuard already running in another window?"
    lsof -nP -iTCP:"$PORT" -sTCP:LISTEN | tail -n +2
    exit 1
fi

echo
echo "  CacaoGuard"
echo "  ----------"
echo "  On this laptop:      http://localhost:$PORT"
for ip in $(ifconfig | awk '/inet / && $2 != "127.0.0.1" {print $2}'); do
    case "$ip" in
        192.168.4.*) echo "  Phones on the drone hotspot (PiDrone-Setup):  http://$ip:$PORT" ;;
        *)           echo "  Phones on this Wi-Fi: http://$ip:$PORT" ;;
    esac
done
PI_URL_CHECK="$(sed -n 's/^PI_URL=//p' .env 2>/dev/null | tail -1)"; PI_URL_CHECK="${PI_URL_CHECK:-http://192.168.4.1:8080}"
if curl -s -m 2 -o /dev/null "$PI_URL_CHECK/status"; then
    echo "  Drone Pi:            reachable at $PI_URL_CHECK"
else
    echo "  Drone Pi:            NOT reachable at $PI_URL_CHECK. Is the laptop on the Pi's network? (video and GPS need it)"
fi
echo "  Stop: Ctrl-C or close this window."
echo

# caffeinate: the Mac must not sleep mid-flight, or video, GPS and scans stop
exec caffeinate -i .venv/bin/uvicorn main:app --host 0.0.0.0 --port "$PORT"
