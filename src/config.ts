// Address of the CacaoGuard detection backend (cacaoguard_backend, runs on the laptop).
// On a phone, localhost is the phone itself: set EXPO_PUBLIC_BACKEND_URL=http://<laptop-LAN-IP>:8000 in .env
export const BACKEND_URL = (process.env.EXPO_PUBLIC_BACKEND_URL || "http://localhost:8000").replace(/\/+$/, "");

export const WS_URL = BACKEND_URL.replace(/^http/, "ws") + "/ws/live";
