import React, { useState } from "react";
import { ActivityIndicator, Image, Linking, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { api, Finding } from "../../services/api";
import { useScanDetail } from "../../hooks/useScans";
import { HealthBar } from "../../components/ScanHistory";
import FindingsMap from "../../components/FindingsMap";
import { Card, EmptyState, Header, Screen } from "../../ui";
import { colors } from "../../theme";
import { COLORS as C, formatDate, formatDuration, healthyPercent, scanVerdict } from "../../components/scanFormat";

// One scan from the detection backend: totals, classes, and every pod it found with photo and GPS.
export default function ScanDetail({ route, navigation }: any) {
	const id: number = route.params.id;
	const { data: scan, error, loading, refreshing, refresh } = useScanDetail(id);
	const [onlyUnhealthy, setOnlyUnhealthy] = useState(true);

	const subtitle = scan ? `${scan.drone_name ? scan.drone_name + " • " : ""}${formatDate(scan.started)} • ${formatDuration(scan.started, scan.ended)}` : undefined;
	const header = <Header title={scan?.farm || `Scan #${id}`} subtitle={subtitle} onBack={() => navigation.goBack()} />;

	if (!scan) {
		return (
			<Screen tabs={false}>
				{header}
				<View style={styles.center}>
					{loading ? <ActivityIndicator color={C.dark} /> : <EmptyState icon="cloud-offline-outline" title="Scan unavailable" message={error || "Scan not found"} />}
				</View>
			</Screen>
		);
	}

	const t = scan.totals;
	const v = scanVerdict({ active: scan.active, findings: t.findings, unhealthy: t.unhealthy });
	const pct = healthyPercent(t.healthy, t.findings);
	const findings = scan.findings
		.filter((f) => !onlyUnhealthy || !f.healthy)
		.sort((a, b) => Number(a.healthy) - Number(b.healthy) || b.t - a.t);
	const located = scan.findings.filter((f) => f.lat != null).length;

	return (
		<Screen tabs={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
			{header}
			{error ? <Text style={[styles.error, { marginTop: 8 }]}>{error}</Text> : null}

			<Card style={styles.card}>
				<View style={styles.rowBetween}>
					<Text style={styles.cardTitle}>Summary</Text>
					<View style={[styles.badge, { backgroundColor: v.bg }]}>
						<Text style={[styles.badgeText, { color: v.color }]}>{v.label}</Text>
					</View>
				</View>
				<View style={styles.tiles}>
					<Tile label="Pods found" value={String(t.findings)} />
					<Tile label="Healthy" value={String(t.healthy)} color={C.healthy} />
					<Tile label="Unhealthy" value={String(t.unhealthy)} color={C.danger} />
				</View>
				<View style={[styles.rowBetween, { marginTop: 14 }]}>
					<Text style={styles.muted}>Healthy pods</Text>
					<Text style={styles.value}>{pct === null ? "–" : `${pct}%`}</Text>
				</View>
				<HealthBar pct={pct ?? 0} empty={pct === null} />
				<View style={[styles.gpsNote]}>
					<Ionicons name="navigate-circle-outline" size={16} color={C.muted} />
					<Text style={styles.muted}>
						{located} of {t.findings} findings have a GPS position.
					</Text>
				</View>
			</Card>

			<Card style={styles.card}>
				<Text style={[styles.cardTitle, { marginBottom: 12 }]}>Map</Text>
				<FindingsMap findings={scan.findings} resetKey={scan.id} />
			</Card>

			{Object.keys(t.by_class).length ? (
				<Card style={styles.card}>
					<Text style={styles.cardTitle}>By class</Text>
					{Object.entries(t.by_class)
						.sort((a, b) => b[1] - a[1])
						.map(([name, n]) => {
							const healthy = scan.findings.find((f) => f.cls === name)?.healthy;
							return (
								<View key={name} style={[styles.rowBetween, { marginTop: 10 }]}>
									<View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
										<View style={[styles.dot, { backgroundColor: healthy ? C.healthy : C.danger }]} />
										<Text style={styles.value}>{name}</Text>
									</View>
									<Text style={styles.muted}>
										{n} ({Math.round((n / t.findings) * 100)}%)
									</Text>
								</View>
							);
						})}
				</Card>
			) : null}

			<View style={styles.findingsHeader}>
				<Text style={[styles.cardTitle, { fontSize: 18 }]}>Findings</Text>
				<TouchableOpacity onPress={() => setOnlyUnhealthy((x) => !x)} style={styles.toggle}>
					<Ionicons name={onlyUnhealthy ? "checkbox" : "square-outline"} size={16} color={colors.primary} />
					<Text style={styles.value}>Unhealthy only</Text>
				</TouchableOpacity>
			</View>
			{findings.length === 0 ? (
				<EmptyState
					icon={onlyUnhealthy ? "leaf-outline" : "scan-outline"}
					title={onlyUnhealthy ? "No unhealthy pods" : "Nothing found"}
					message={onlyUnhealthy ? "No unhealthy pods in this scan." : "Nothing found in this scan."}
				/>
			) : (
				<Card style={{ marginTop: 12, paddingVertical: 4 }}>
					{findings.map((f, i) => (
						<FindingRow key={f.id} f={f} last={i === findings.length - 1} />
					))}
				</Card>
			)}
		</Screen>
	);
}

function FindingRow({ f, last }: { f: Finding; last?: boolean }) {
	const hasGps = f.lat != null && f.lon != null;
	return (
		<View style={[styles.finding, last && { borderBottomWidth: 0 }]}>
			{f.snapshot ? (
				<Image source={{ uri: api.snapshotUrl(f.snapshot) }} style={styles.thumb} />
			) : (
				<View style={[styles.thumb, styles.center, { padding: 0 }]}>
					<Ionicons name={f.healthy ? "leaf-outline" : "image-outline"} size={20} color={f.healthy ? C.healthy : C.muted} />
				</View>
			)}
			<View style={{ flex: 1 }}>
				<Text style={[styles.value, { color: f.healthy ? C.healthy : C.danger }]}>
					{f.cls} <Text style={styles.muted}>{Math.round(f.conf * 100)}% confidence</Text>
				</Text>
				<Text style={styles.muted}>
					{new Date(f.t * 1000).toLocaleTimeString()}
					{f.alt != null ? ` • ${f.alt.toFixed(1)} m up` : ""}
				</Text>
				{hasGps ? (
					<TouchableOpacity
						onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${f.lat},${f.lon}`)}
					>
						<Text style={styles.link}>
							{f.lat!.toFixed(6)}, {f.lon!.toFixed(6)} ↗
						</Text>
					</TouchableOpacity>
				) : (
					<Text style={styles.muted}>no GPS fix</Text>
				)}
			</View>
		</View>
	);
}

function Tile({ label, value, color = C.dark }: { label: string; value: string; color?: string }) {
	return (
		<View style={{ flex: 1, alignItems: "center" }}>
			<Text style={{ fontSize: 22, fontWeight: "800", color }}>{value}</Text>
			<Text style={[styles.muted, { fontSize: 11 }]}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	center: { alignItems: "center", justifyContent: "center", padding: 40 },
	muted: { color: C.muted, fontSize: 12 },
	error: { color: C.danger, fontSize: 12 },
	card: { marginTop: 16 },
	cardTitle: { color: C.dark, fontSize: 16, fontWeight: "700" },
	rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
	badge: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
	badgeText: { fontSize: 12, fontWeight: "700" },
	tiles: { flexDirection: "row", marginTop: 14, backgroundColor: C.bg, borderRadius: 14, paddingVertical: 12, borderWidth: 1, borderColor: C.border },
	value: { color: C.dark, fontSize: 13, fontWeight: "700" },
	dot: { width: 10, height: 10, borderRadius: 5 },
	gpsNote: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12 },
	findingsHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 28 },
	toggle: { flexDirection: "row", alignItems: "center", gap: 6 },
	finding: {
		flexDirection: "row",
		gap: 12,
		alignItems: "center",
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: C.border,
	},
	thumb: { width: 56, height: 56, borderRadius: 12, backgroundColor: C.bg },
	link: { color: C.brown, fontSize: 12, fontWeight: "600", marginTop: 2 },
});
