import React, { useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LiveFeed } from "../hooks/useLiveFeed";
import { colors, radius, shadow } from "../theme";
import { api } from "../services/api";
import { useDrones } from "../context/DroneContext";

const C = {
	dark: colors.text,
	muted: colors.textMuted,
	card: colors.surface,
	border: colors.border,
	bg: colors.surfaceAlt,
	healthy: colors.success,
	danger: colors.danger,
};

// Start/stop a scan, live totals of what the model has found, and the latest unhealthy pods with photo and GPS.
export default function DetectionPanel({ feed, defaultFarm = "" }: { feed: LiveFeed; defaultFarm?: string }) {
	const { droneId } = useDrones();
	const { connected, message, recentUnhealthy } = feed;
	const scan = message?.scan ?? null;
	const totals = scan?.totals;
	const [farm, setFarm] = useState(defaultFarm);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const toggle = async () => {
		setBusy(true);
		setError(null);
		try {
			if (scan) await api.stopScan(scan.id);
			else await api.startScan(farm, droneId);
		} catch (e: any) {
			setError(e?.message || "Request failed");
		} finally {
			setBusy(false);
		}
	};

	const healthyPct = totals && totals.findings ? Math.round((totals.healthy / totals.findings) * 100) : null;
	const classes = totals ? Object.entries(totals.by_class).sort((a, b) => b[1] - a[1]) : [];
	const healthyOf = new Map((message?.status.classes || []).map((c) => [c.name, c.healthy]));

	return (
		<View style={styles.card}>
			<View style={styles.header}>
				<Text style={styles.title}>Pod Health Scan</Text>
				{scan ? (
					<View style={styles.recording}>
						<View style={styles.dot} />
						<Text style={styles.recordingText}>Recording #{scan.id}</Text>
					</View>
				) : null}
			</View>

			{!scan ? (
				<TextInput
					style={styles.input}
					placeholder="Farm / block name (optional)"
					placeholderTextColor={C.muted}
					value={farm}
					onChangeText={setFarm}
				/>
			) : null}

			<TouchableOpacity
				style={[styles.button, { backgroundColor: scan ? C.danger : colors.primary, opacity: !connected || busy ? 0.5 : 1 }]}
				disabled={!connected || busy}
				onPress={toggle}
			>
				{busy ? (
					<ActivityIndicator color="#fff" />
				) : (
					<>
						<Ionicons name={scan ? "stop-circle-outline" : "play-circle-outline"} size={18} color="#fff" />
						<Text style={styles.buttonText}>{scan ? "Stop scan" : "Start scan"}</Text>
					</>
				)}
			</TouchableOpacity>
			{error ? <Text style={styles.error}>{error}</Text> : null}
			{!connected ? <Text style={styles.muted}>Waiting for the detection server…</Text> : null}

			{totals ? (
				<>
					<View style={styles.stats}>
						<Stat label="Pods found" value={String(totals.findings)} />
						<Stat label="Healthy" value={String(totals.healthy)} color={C.healthy} />
						<Stat label="Unhealthy" value={String(totals.unhealthy)} color={C.danger} />
						<Stat label="Healthy %" value={healthyPct === null ? "–" : `${healthyPct}%`} />
					</View>
					{classes.length ? (
						<View style={styles.classes}>
							{classes.map(([name, n]) => (
								<View key={name} style={[styles.classPill, { borderColor: healthyOf.get(name) ? C.healthy : C.danger }]}>
									<Text style={[styles.classText, { color: healthyOf.get(name) ? C.healthy : C.danger }]}>
										{name} · {n}
									</Text>
								</View>
							))}
						</View>
					) : null}
				</>
			) : (
				<Text style={[styles.muted, { marginTop: 10 }]}>
					Start a scan to record every pod the model finds, with the drone's GPS position.
				</Text>
			)}

			{scan && recentUnhealthy.length ? (
				<View style={{ marginTop: 14 }}>
					<Text style={styles.subtitle}>Latest unhealthy pods</Text>
					{recentUnhealthy.slice(0, 6).map((f) => (
						<View key={f.id} style={styles.finding}>
							{f.snapshot ? (
								<Image source={{ uri: api.snapshotUrl(f.snapshot) }} style={styles.thumb} />
							) : (
								<View style={[styles.thumb, { alignItems: "center", justifyContent: "center" }]}>
									<Ionicons name="image-outline" size={18} color={C.muted} />
								</View>
							)}
							<View style={{ flex: 1 }}>
								<Text style={styles.findingTitle}>
									{f.cls} <Text style={styles.muted}>{Math.round(f.conf * 100)}%</Text>
								</Text>
								<Text style={styles.muted}>
									{f.lat != null && f.lon != null ? `${f.lat.toFixed(6)}, ${f.lon.toFixed(6)}` : "no GPS fix"}
									{f.alt != null ? ` • ${f.alt.toFixed(1)} m` : ""}
								</Text>
								<Text style={styles.muted}>{new Date(f.t * 1000).toLocaleTimeString()}</Text>
							</View>
						</View>
					))}
				</View>
			) : null}
		</View>
	);
}

function Stat({ label, value, color = C.dark }: { label: string; value: string; color?: string }) {
	return (
		<View style={styles.stat}>
			<Text style={[styles.statValue, { color }]}>{value}</Text>
			<Text style={styles.statLabel}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: C.card,
		borderColor: C.border,
		borderRadius: radius.lg,
		borderWidth: 1,
		padding: 16,
		marginTop: 16,
		...shadow.card,
	},
	header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
	title: { color: C.dark, fontSize: 16, fontWeight: "700" },
	subtitle: { color: C.dark, fontSize: 14, fontWeight: "bold", marginBottom: 6 },
	recording: { flexDirection: "row", alignItems: "center", gap: 6 },
	dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.danger },
	recordingText: { color: C.danger, fontSize: 12, fontWeight: "bold" },
	input: {
		borderColor: C.border,
		borderWidth: 1,
		borderRadius: radius.md,
		backgroundColor: C.bg,
		paddingHorizontal: 14,
		paddingVertical: 12,
		color: C.dark,
		fontSize: 14,
		marginBottom: 10,
	},
	button: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		borderRadius: radius.md,
		paddingVertical: 14,
	},
	buttonText: { color: "#fff", fontSize: 15, fontWeight: "700" },
	error: { color: C.danger, fontSize: 12, marginTop: 6 },
	muted: { color: C.muted, fontSize: 12 },
	stats: { flexDirection: "row", marginTop: 14, backgroundColor: C.bg, borderRadius: 12, paddingVertical: 12, borderWidth: 1, borderColor: C.border },
	stat: { flex: 1, alignItems: "center" },
	statValue: { fontSize: 20, fontWeight: "800" },
	statLabel: { color: C.muted, fontSize: 11, marginTop: 2 },
	classes: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 10 },
	classPill: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
	classText: { fontSize: 12, fontWeight: "bold" },
	finding: { flexDirection: "row", gap: 10, alignItems: "center", paddingVertical: 6, borderTopWidth: 1, borderTopColor: C.border },
	thumb: { width: 48, height: 48, borderRadius: 10, backgroundColor: C.bg },
	findingTitle: { color: C.dark, fontSize: 14, fontWeight: "bold" },
});
