import React, { useState } from "react";
import { ActivityIndicator, Image, Linking, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { api, Finding } from "../../services/api";
import { useScanDetail } from "../../hooks/useScans";
import { HealthBar } from "../../components/ScanHistory";
import FindingsMap from "../../components/FindingsMap";
import { COLORS as C, formatDate, formatDuration, healthyPercent, scanVerdict } from "../../components/scanFormat";

// One scan from the detection backend: totals, classes, and every pod it found with photo and GPS.
export default function ScanDetail({ route, navigation }: any) {
	const id: number = route.params.id;
	const { data: scan, error, loading, refreshing, refresh } = useScanDetail(id);
	const [onlyUnhealthy, setOnlyUnhealthy] = useState(true);

	const header = (
		<View style={styles.header}>
			<TouchableOpacity onPress={() => navigation.goBack()} style={styles.back} hitSlop={10}>
				<Ionicons name="chevron-back" size={22} color={C.dark} />
			</TouchableOpacity>
			<View style={{ flex: 1 }}>
				<Text style={styles.title}>{scan?.farm || `Scan #${id}`}</Text>
				{scan ? (
					<Text style={styles.muted}>
						{formatDate(scan.started)} • {formatDuration(scan.started, scan.ended)}
					</Text>
				) : null}
			</View>
		</View>
	);

	if (!scan) {
		return (
			<SafeAreaView style={styles.container}>
				{header}
				<View style={styles.center}>
					{loading ? <ActivityIndicator color={C.dark} /> : <Text style={styles.muted}>{error || "Scan not found"}</Text>}
				</View>
			</SafeAreaView>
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
		<SafeAreaView style={styles.container}>
			<ScrollView
				contentContainerStyle={{ paddingBottom: 120 }}
				refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
			>
				{header}
				{error ? <Text style={[styles.error, { marginHorizontal: 20 }]}>{error}</Text> : null}

				<View style={styles.card}>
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
					<View style={[styles.rowBetween, { marginTop: 12 }]}>
						<Text style={styles.muted}>Healthy pods</Text>
						<Text style={styles.value}>{pct === null ? "–" : `${pct}%`}</Text>
					</View>
					<HealthBar pct={pct ?? 0} empty={pct === null} />
					<Text style={[styles.muted, { marginTop: 10 }]}>
						{located} of {t.findings} findings have a GPS position.
					</Text>
				</View>

				<View style={styles.card}>
					<Text style={[styles.cardTitle, { marginBottom: 10 }]}>Map</Text>
					<FindingsMap findings={scan.findings} resetKey={scan.id} />
				</View>

				{Object.keys(t.by_class).length ? (
					<View style={styles.card}>
						<Text style={styles.cardTitle}>By class</Text>
						{Object.entries(t.by_class)
							.sort((a, b) => b[1] - a[1])
							.map(([name, n]) => {
								const healthy = scan.findings.find((f) => f.cls === name)?.healthy;
								return (
									<View key={name} style={[styles.rowBetween, { marginTop: 8 }]}>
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
					</View>
				) : null}

				<View style={styles.findingsHeader}>
					<Text style={styles.cardTitle}>Findings</Text>
					<TouchableOpacity onPress={() => setOnlyUnhealthy((x) => !x)} style={styles.toggle}>
						<Ionicons name={onlyUnhealthy ? "checkbox" : "square-outline"} size={16} color={C.dark} />
						<Text style={styles.value}>Unhealthy only</Text>
					</TouchableOpacity>
				</View>
				{findings.length === 0 ? (
					<Text style={[styles.muted, { marginHorizontal: 20, marginTop: 8 }]}>
						{onlyUnhealthy ? "No unhealthy pods in this scan." : "Nothing found in this scan."}
					</Text>
				) : (
					findings.map((f) => <FindingRow key={f.id} f={f} />)
				)}
			</ScrollView>
		</SafeAreaView>
	);
}

function FindingRow({ f }: { f: Finding }) {
	const hasGps = f.lat != null && f.lon != null;
	return (
		<View style={styles.finding}>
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
			<Text style={{ fontSize: 20, fontWeight: "bold", color }}>{value}</Text>
			<Text style={[styles.muted, { fontSize: 11 }]}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: "#FFFFFF" },
	center: { alignItems: "center", justifyContent: "center", padding: 40 },
	header: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 4 },
	back: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.bg, alignItems: "center", justifyContent: "center" },
	title: { color: C.dark, fontSize: 22, fontWeight: "bold" },
	muted: { color: C.muted, fontSize: 12 },
	error: { color: C.danger, fontSize: 12 },
	card: {
		backgroundColor: C.card,
		borderColor: C.border,
		borderWidth: 1,
		borderRadius: 20,
		padding: 14,
		marginHorizontal: 20,
		marginTop: 16,
	},
	cardTitle: { color: C.dark, fontSize: 16, fontWeight: "bold" },
	rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
	badge: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
	badgeText: { fontSize: 12, fontWeight: "bold" },
	tiles: { flexDirection: "row", marginTop: 12, backgroundColor: C.bg, borderRadius: 12, paddingVertical: 10 },
	value: { color: C.dark, fontSize: 13, fontWeight: "bold" },
	dot: { width: 10, height: 10, borderRadius: 5 },
	findingsHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginHorizontal: 20, marginTop: 20 },
	toggle: { flexDirection: "row", alignItems: "center", gap: 6 },
	finding: {
		flexDirection: "row",
		gap: 12,
		alignItems: "center",
		marginHorizontal: 20,
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: C.border,
	},
	thumb: { width: 56, height: 56, borderRadius: 12, backgroundColor: C.bg },
	link: { color: C.brown, fontSize: 12, fontWeight: "600" },
});
