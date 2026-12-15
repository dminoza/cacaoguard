import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BACKEND_URL } from "../config";
import { colors, shadow } from "../theme";
import { ScanSummary } from "../services/api";
import { COLORS as C, formatDate, formatDuration, healthyPercent, scanVerdict } from "./scanFormat";

type Filter = "all" | "unhealthy" | "healthy";
const FILTERS: { key: Filter; label: string }[] = [
	{ key: "all", label: "All" },
	{ key: "unhealthy", label: "Unhealthy found" },
	{ key: "healthy", label: "All healthy" },
];

type Props = {
	scans: ScanSummary[] | null;
	loading: boolean;
	error: string | null;
	onOpen: (scan: ScanSummary) => void;
};

// Totals over all scans, a filter, and one card per scan from the detection backend.
export default function ScanHistory({ scans, loading, error, onOpen }: Props) {
	const [filter, setFilter] = useState<Filter>("all");

	if (loading && !scans) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={C.dark} />
			</View>
		);
	}

	const all = scans || [];
	const pods = all.reduce((n, s) => n + s.findings, 0);
	const healthy = all.reduce((n, s) => n + s.healthy, 0);
	const unhealthy = pods - healthy;
	const pct = healthyPercent(healthy, pods);
	const shown = all.filter((s) =>
		filter === "all" ? true : filter === "unhealthy" ? s.unhealthy > 0 : s.findings > 0 && s.unhealthy === 0,
	);

	return (
		<View>
			{error ? (
				<View style={styles.errorBox}>
					<Ionicons name="cloud-offline-outline" size={18} color={C.danger} />
					<View style={{ flex: 1 }}>
						<Text style={styles.errorTitle}>Can't reach the detection server</Text>
						<Text style={styles.muted}>
							{scans ? "Showing the last loaded scans. " : ""}Check that cacaoguard_backend is running at {BACKEND_URL}. Pull down to retry.
						</Text>
					</View>
				</View>
			) : null}

			<View style={styles.tiles}>
				<Tile label="Scans" value={String(all.length)} />
				<Tile label="Pods found" value={String(pods)} />
				<Tile label="Healthy" value={String(healthy)} color={C.healthy} />
				<Tile label="Unhealthy" value={String(unhealthy)} color={C.danger} />
			</View>
			{pct !== null ? (
				<View style={styles.overall}>
					<View style={styles.rowBetween}>
						<Text style={styles.label}>Overall pod health</Text>
						<Text style={styles.value}>{pct}% healthy</Text>
					</View>
					<HealthBar pct={pct} />
				</View>
			) : null}

			<View style={styles.filters}>
				{FILTERS.map((f) => (
					<TouchableOpacity
						key={f.key}
						onPress={() => setFilter(f.key)}
						style={[styles.pill, filter === f.key && { backgroundColor: colors.primary, borderColor: colors.primary }]}
					>
						<Text style={[styles.pillText, filter === f.key && { color: "#fff" }]}>{f.label}</Text>
					</TouchableOpacity>
				))}
			</View>

			<Text style={styles.heading}>Recent Diagnostic Runs</Text>
			{shown.length === 0 ? (
				<View style={styles.empty}>
					<Ionicons name="scan-outline" size={28} color={C.muted} />
					<Text style={styles.muted}>
						{all.length ? "No scans match this filter." : "No scans yet. Start one from the Monitor tab while the drone flies."}
					</Text>
				</View>
			) : (
				shown.map((s) => <ScanCard key={s.id} scan={s} onPress={() => onOpen(s)} />)
			)}
		</View>
	);
}

function ScanCard({ scan, onPress }: { scan: ScanSummary; onPress: () => void }) {
	const v = scanVerdict(scan);
	const pct = healthyPercent(scan.healthy, scan.findings);
	return (
		<TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
			<View style={styles.rowBetween}>
				<View style={{ flex: 1, paddingRight: 8 }}>
					<Text style={styles.cardTitle}>{scan.farm || `Scan #${scan.id}`}</Text>
					<Text style={styles.muted}>
						{scan.drone_name ? `${scan.drone_name} • ` : ""}
						{formatDate(scan.started)} • {formatDuration(scan.started, scan.ended)}
					</Text>
				</View>
				<View style={[styles.badge, { backgroundColor: v.bg }]}>
					<Text style={[styles.badgeText, { color: v.color }]}>{v.label}</Text>
				</View>
			</View>
			<View style={[styles.rowBetween, { marginTop: 12 }]}>
				<Text style={styles.label}>Healthy pods</Text>
				<Text style={styles.value}>{pct === null ? "–" : `${pct}%`}</Text>
			</View>
			<HealthBar pct={pct ?? 0} empty={pct === null} />
			<View style={[styles.rowBetween, { marginTop: 10 }]}>
				<Text style={styles.muted}>
					{scan.findings} pods • <Text style={{ color: C.healthy }}>{scan.healthy} healthy</Text> •{" "}
					<Text style={{ color: C.danger }}>{scan.unhealthy} unhealthy</Text>
				</Text>
				<Ionicons name="chevron-forward" size={16} color={C.muted} />
			</View>
		</TouchableOpacity>
	);
}

export function HealthBar({ pct, empty = false }: { pct: number; empty?: boolean }) {
	return (
		<View style={[styles.bar, { backgroundColor: empty ? C.bg : C.dangerBg }]}>
			{!empty ? <View style={[styles.barFill, { width: `${pct}%` }]} /> : null}
		</View>
	);
}

function Tile({ label, value, color = C.dark }: { label: string; value: string; color?: string }) {
	return (
		<View style={styles.tile}>
			<Text style={[styles.tileValue, { color }]}>{value}</Text>
			<Text style={styles.tileLabel}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	center: { padding: 40, alignItems: "center" },
	errorBox: {
		flexDirection: "row",
		gap: 10,
		marginTop: 16,
		padding: 12,
		borderRadius: 16,
		backgroundColor: C.dangerBg,
	},
	errorTitle: { color: C.danger, fontWeight: "bold", fontSize: 14, marginBottom: 2 },
	tiles: {
		flexDirection: "row",
		marginTop: 16,
		backgroundColor: C.card,
		borderColor: C.border,
		borderWidth: 1,
		borderRadius: 20,
		paddingVertical: 16,
		...shadow.card,
	},
	tile: { flex: 1, alignItems: "center" },
	tileValue: { fontSize: 22, fontWeight: "800" },
	tileLabel: { color: C.muted, fontSize: 11, marginTop: 2 },
	overall: { marginTop: 12 },
	filters: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
	pill: { borderWidth: 1, borderColor: C.border, backgroundColor: C.card, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
	pillText: { color: C.dark, fontSize: 13, fontWeight: "600" },
	heading: { color: C.dark, fontSize: 18, fontWeight: "700", marginTop: 28, marginBottom: 4 },
	empty: { alignItems: "center", gap: 8, padding: 30 },
	card: {
		backgroundColor: C.card,
		borderColor: C.border,
		borderWidth: 1,
		borderRadius: 20,
		padding: 16,
		marginTop: 12,
		...shadow.card,
	},
	cardTitle: { color: C.dark, fontSize: 16, fontWeight: "bold", marginBottom: 2 },
	rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
	badge: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
	badgeText: { fontSize: 12, fontWeight: "bold" },
	label: { color: C.muted, fontSize: 13 },
	value: { color: C.dark, fontSize: 13, fontWeight: "bold" },
	muted: { color: C.muted, fontSize: 12 },
	bar: { height: 8, borderRadius: 4, overflow: "hidden", marginTop: 6 },
	barFill: { height: 8, borderRadius: 4, backgroundColor: C.healthy },
});
