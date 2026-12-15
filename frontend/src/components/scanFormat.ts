import { ScanSummary } from "../services/api";
import { colors } from "../theme";

export const COLORS = {
	dark: colors.text,
	muted: colors.textMuted,
	card: colors.surface,
	border: colors.border,
	bg: colors.surfaceAlt,
	healthy: colors.success,
	healthyBg: colors.successSoft,
	danger: colors.danger,
	dangerBg: colors.dangerSoft,
	brown: colors.accent,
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
	if (s.active) return { label: "Recording", color: COLORS.brown, bg: colors.accentSoft };
	if (!s.findings) return { label: "No pods found", color: COLORS.muted, bg: COLORS.bg };
	if (s.unhealthy) return { label: "Unhealthy found", color: COLORS.danger, bg: COLORS.dangerBg };
	return { label: "Healthy", color: COLORS.healthy, bg: COLORS.healthyBg };
}
