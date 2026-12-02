import { BACKEND_URL } from "../config";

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

export type LiveMessage = {
	type: "frame" | "status";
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
	const res = await fetch(BACKEND_URL + path, {
		...init,
		headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
	});
	if (!res.ok) {
		let detail = res.statusText;
		try {
			detail = (await res.json()).detail ?? detail;
		} catch {}
		throw new Error(`${res.status}: ${detail}`);
	}
	return res.json();
}

export const api = {
	startScan: (farm: string) => request<ScanDetail>("/scans", { method: "POST", body: JSON.stringify({ farm }) }),
	stopScan: (id: number) => request<ScanDetail>(`/scans/${id}/stop`, { method: "POST" }),
	listScans: () => request<ScanSummary[]>("/scans"),
	getScan: (id: number) => request<ScanDetail>(`/scans/${id}`),
	snapshotUrl: (name: string) => `${BACKEND_URL}/snapshots/${encodeURIComponent(name)}`,
};
