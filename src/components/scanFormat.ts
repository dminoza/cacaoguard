import { ScanSummary } from "../services/api";

export const COLORS = {
	dark: "#1D3027",
	muted: "#617169",
	card: "#FFFDF8",
	border: "#DCE5DD",
	bg: "#F4F6F1",
	healthy: "#4F875E",
	healthyBg: "#E3EFE5",
	danger: "#D96B4A",
	dangerBg: "#F8E3DC",
	brown: "#B46A3C",
};

export function formatDate(t: number) {
	const d = new Date(t * 1000);
	return `${d.toLocaleDateString()} • ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

export function formatDuration(started: number, ended: number | null) {
	const s = Math.max(0, Math.round((ended ?? Date.now() / 1000) - started));
	if (s < 60) return `${s}s`;
	const m = Math.floor(s / 60);
	return m < 60 ? `${m}m ${s % 60}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
}

export function healthyPercent(healthy: number, total: number) {
	return total ? Math.round((healthy / total) * 100) : null;
}

// The status badge for one scan.
export function scanVerdict(s: Pick<ScanSummary, "active" | "findings" | "unhealthy">) {
	if (s.active) return { label: "Recording", color: COLORS.brown, bg: "#F3E6DA" };
	if (!s.findings) return { label: "No pods found", color: COLORS.muted, bg: COLORS.bg };
	if (s.unhealthy) return { label: "Unhealthy found", color: COLORS.danger, bg: COLORS.dangerBg };
	return { label: "Healthy", color: COLORS.healthy, bg: COLORS.healthyBg };
}
