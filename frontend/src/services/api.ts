import { BACKEND_URL } from "../config";

// Sign-in token from /auth/login. Sent as a Bearer header; links opened without headers (snapshots, the live
// WebSocket) carry it as ?token=. Set by AuthContext.
let authToken = "";
let onUnauthorized: (() => void) | null = null;
export const setAuthToken = (token: string) => {
	authToken = token;
};
export const setUnauthorizedHandler = (fn: (() => void) | null) => {
	onUnauthorized = fn;
};
const withToken = (url: string) => (authToken ? `${url}${url.includes("?") ? "&" : "?"}token=${encodeURIComponent(authToken)}` : url);

// the live feed of one drone (no id = the backend's first drone)
export const wsUrl = (drone?: number | null) =>
	withToken(BACKEND_URL.replace(/^http/, "ws") + "/ws/live" + (drone != null ? `?drone=${drone}` : ""));
const dq = (drone?: number | null) => (drone != null ? `?drone=${drone}` : "");

// viewer, farmer (watch) < operator (scans, missions, flight) < admin (manages viewer/farmer/operator) < superadmin (all)
export type Role = "viewer" | "farmer" | "operator" | "admin" | "superadmin";
export type User = {
	id: number;
	username: string;
	role: Role;
	created: number;
	last_login: number | null;
	can_manage?: boolean; // in the Users list: whether you may change this account
};
export const ROLE_LEVEL: Record<Role, number> = { viewer: 0, farmer: 0, operator: 1, admin: 2, superadmin: 3 };
const level = (u: User | null) => (u ? (ROLE_LEVEL[u.role] ?? 0) : 0);
export const canOperate = (u: User | null) => level(u) >= 1;
export const isAdmin = (u: User | null) => level(u) >= 2;
export const ALL_ROLES: Role[] = ["viewer", "farmer", "operator", "admin", "superadmin"];
// roles this user may give to accounts (admins: up to operator; superadmins: all)
export const assignableRoles = (u: User | null): Role[] =>
	u?.role === "superadmin" ? ALL_ROLES : u?.role === "admin" ? ALL_ROLES.filter((r) => ROLE_LEVEL[r] < 2) : [];
export const ROLE_LABEL: Record<Role, string> = { viewer: "Viewer", farmer: "Farmer", operator: "Operator", admin: "Admin", superadmin: "Super admin" };

export type Detection = {
	cls: string;
	conf: number;
	box: [number, number, number, number];
	healthy: boolean;
};

export type Telemetry = {
	pi_reachable: boolean;
	link?: boolean;
	lat?: number | null;
	lon?: number | null;
	alt?: number | null;
	heading?: number | null;
	groundspeed?: number | null;
	mode?: string | null;
	armed?: boolean | null;
	fix?: number | null;
	sats?: number | null;
	voltage?: number | null;
	battery_percent?: number | null;
	battery_level?: string | null;
	camera_live?: boolean;
	wp_current?: number | null; // mission item the drone is flying to (0 home, 1 takeoff, 2 speed, 3.. waypoints)
};

export type MissionWaypoint = { lat: number; lon: number; alt: number; hold: number };

export type MissionPlan = {
	alt: number; // take-off altitude, metres
	speed: number; // m/s
	end: "RTL" | "LAND";
	waypoints: MissionWaypoint[];
};

export type MissionCheck = { ok: boolean; level: "block" | "warn"; text: string };

export type MissionAction = "start" | "resume" | "hold" | "rtl" | "land";

// The Pi's waypoint-mission state, relayed by the backend.
export type MissionState = {
	pi_reachable: boolean;
	error: string | null;
	onboard?: MissionPlan | null; // mission on the drone (null if none made by this app)
	onboard_count?: number | null;
	limits?: { max_dist: number; max_alt: number } | null;
	checks?: MissionCheck[];
	messages?: { t: number; text: string }[];
};

export type ScanTotals = {
	findings: number;
	healthy: number;
	unhealthy: number;
	by_class: Record<string, number>;
};

export type BackendStatus = {
	source: string;
	video_live: boolean;
	video_error: string | null;
	model_loaded: boolean;
	model_error: string | null;
	classes: { id: number; name: string; healthy: boolean }[];
	telemetry_error: string | null;
	fps: number;
	infer_ms: number;
};

export type Finding = {
	id: number;
	scan_id: number;
	t: number;
	cls: string;
	conf: number;
	healthy: boolean;
	lat: number | null;
	lon: number | null;
	alt: number | null;
	snapshot: string | null;
};

// One drone = one Raspberry Pi running mission control. The Pi's access key stays on the backend.
export type DroneInfo = { id: number; name: string };
export type Drone = DroneInfo & {
	pi_url: string;
	source: string; // "pi", or a test video on the laptop
	has_key: boolean;
	created: number;
	video_live: boolean;
	telemetry: Partial<Telemetry>;
	scan: { id: number; totals: ScanTotals } | null;
	error: string | null;
};
export type DroneChange = { name?: string; pi_url?: string; pi_key?: string; source?: string };

export type LiveMessage = {
	type: "frame" | "status" | "removed"; // removed: an admin removed this drone
	drone?: DroneInfo;
	t: number;
	frame?: string; // base64 JPEG, boxes already drawn
	width?: number;
	height?: number;
	detections?: Detection[];
	frame_status?: "healthy" | "unhealthy" | "none";
	new_findings?: Finding[];
	telemetry: Telemetry;
	status: BackendStatus;
	scan: { id: number; totals: ScanTotals } | null;
};

export type ScanSummary = {
	id: number;
	farm: string;
	started: number;
	ended: number | null;
	drone_id: number;
	drone_name: string;
	findings: number;
	healthy: number;
	unhealthy: number;
	active: boolean;
};

export type ScanDetail = Omit<ScanSummary, "findings" | "healthy" | "unhealthy"> & {
	totals: ScanTotals;
	findings: Finding[];
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
	let res: Response;
	try {
		res = await fetch(BACKEND_URL + path, {
			...init,
			headers: {
				"Content-Type": "application/json",
				...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
				...(init?.headers || {}),
			},
		});
	} catch {
		throw new Error(`can't reach ${BACKEND_URL}`);
	}
	if (res.status === 401 && !path.startsWith("/auth/")) onUnauthorized?.();
	if (!res.ok) {
		let detail = res.statusText;
		try {
			detail = (await res.json()).detail ?? detail;
		} catch {}
		const err: Error & { status?: number } = new Error(res.status < 500 ? String(detail) : `${res.status}: ${detail}`);
		err.status = res.status;
		throw err;
	}
	return res.json();
}

export const api = {
	login: (username: string, password: string) =>
		request<{ token: string; user: User; auth: boolean }>("/auth/login", {
			method: "POST",
			body: JSON.stringify({ username, password, client: "CacaoGuard mobile" }),
		}),
	logout: () => request<{ ok: boolean }>("/auth/logout", { method: "POST" }),
	me: () => request<{ user: User; auth: boolean }>("/auth/me"),
	changePassword: (current: string, next: string) =>
		request<{ ok: boolean }>("/auth/password", { method: "POST", body: JSON.stringify({ current, new: next }) }),
	listUsers: () => request<User[]>("/users"),
	addUser: (username: string, password: string, role: Role) =>
		request<User>("/users", { method: "POST", body: JSON.stringify({ username, password, role }) }),
	updateUser: (id: number, change: { role?: Role; password?: string }) =>
		request<User>(`/users/${id}`, { method: "PATCH", body: JSON.stringify(change) }),
	removeUser: (id: number) => request<{ ok: boolean }>(`/users/${id}`, { method: "DELETE" }),
	listDrones: () => request<Drone[]>("/drones"),
	addDrone: (d: DroneChange & { name: string }) => request<Drone>("/drones", { method: "POST", body: JSON.stringify(d) }),
	updateDrone: (id: number, d: DroneChange) => request<Drone>(`/drones/${id}`, { method: "PATCH", body: JSON.stringify(d) }),
	removeDrone: (id: number) => request<{ ok: boolean }>(`/drones/${id}`, { method: "DELETE" }),
	startScan: (farm: string, drone?: number | null) =>
		request<ScanDetail>("/scans", { method: "POST", body: JSON.stringify({ farm, drone: drone ?? null }) }),
	stopScan: (id: number) => request<ScanDetail>(`/scans/${id}/stop`, { method: "POST" }),
	listScans: (drone?: number | null) => request<ScanSummary[]>("/scans" + dq(drone)),
	getScan: (id: number) => request<ScanDetail>(`/scans/${id}`),
	missionState: (drone?: number | null) => request<MissionState>("/mission" + dq(drone)),
	uploadMission: (plan: MissionPlan, drone?: number | null) =>
		request<MissionState>("/mission" + dq(drone), { method: "POST", body: JSON.stringify(plan) }),
	readMission: (drone?: number | null) => request<MissionState>("/mission/read" + dq(drone), { method: "POST" }),
	missionCommand: (action: MissionAction, drone?: number | null) =>
		request<MissionState>("/mission/command" + dq(drone), { method: "POST", body: JSON.stringify({ action }) }),
	snapshotUrl: (name: string) => withToken(`${BACKEND_URL}/snapshots/${encodeURIComponent(name)}`),
};
