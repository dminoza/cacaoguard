import React from "react";
import { ActivityIndicator, Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BACKEND_URL } from "../config";
import { LiveFeed } from "../hooks/useLiveFeed";
import { colors, radius, shadow } from "../theme";

const C = {
	dark: colors.text,
	muted: colors.textMuted,
	card: colors.surface,
	border: colors.border,
	bg: colors.surfaceAlt,
	healthy: colors.success,
	danger: colors.danger,
	brown: colors.accent,
};

const fmt = (v: number | null | undefined, digits = 0, unit = "") =>
	v === null || v === undefined ? "–" : `${v.toFixed(digits)}${unit}`;

// The drone's camera view with the model's boxes drawn in, a LIVE badge, a health chip and a telemetry HUD.
export default function LiveDroneFeed({ feed }: { feed: LiveFeed }) {
	const { connected, frameUri, message } = feed;
	const status = message?.status;
	const t = message?.telemetry;
	const videoLive = connected && !!status?.video_live;
	const detections = message?.type === "frame" ? message.detections || [] : [];
	const unhealthy = detections.filter((d) => !d.healthy).length;
	const ratio = message?.width && message?.height ? message.width / message.height : 4 / 3;

	let offline: { icon: keyof typeof Ionicons.glyphMap; title: string; detail: string } | null = null;
	if (!connected) {
		offline = {
			icon: "cloud-offline-outline",
			title: "Detection server unreachable",
			detail: `Start cacaoguard_backend and check ${BACKEND_URL}`,
		};
	} else if (!videoLive) {
		offline = {
			icon: "videocam-off-outline",
			title: "Drone camera off",
			detail: status?.video_error || "Waiting for video from the drone…",
		};
	}

	return (
		<View style={styles.card}>
			<View style={styles.header}>
				<View style={styles.row}>
					<View style={styles.titleIcon}><Ionicons name="airplane" size={14} color={colors.primary} /></View>
					<Text style={styles.title}>{status?.source === "pi" || !status ? "UAV camera" : `Test source: ${status.source}`}</Text>
				</View>
				<View style={[styles.badge, { backgroundColor: videoLive ? C.danger : C.muted }]}>
					<View style={styles.badgeDot} />
					<Text style={styles.badgeText}>{videoLive ? "LIVE" : "OFFLINE"}</Text>
				</View>
			</View>

			<View style={[styles.video, { aspectRatio: ratio }]}>
				{frameUri && videoLive ? (
					<Image source={{ uri: frameUri }} style={StyleSheet.absoluteFill} resizeMode="contain" fadeDuration={0} />
				) : (
					<View style={styles.placeholder}>
						{offline ? <Ionicons name={offline.icon} size={32} color="#E7D8C6" /> : <ActivityIndicator color="#E7D8C6" />}
						<Text style={styles.placeholderTitle}>{offline?.title || "Connecting…"}</Text>
						{offline ? <Text style={styles.placeholderText}>{offline.detail}</Text> : null}
					</View>
				)}

				{videoLive ? (
					<View style={styles.chipWrap}>
						{!status?.model_loaded ? (
							<View style={[styles.chip, { backgroundColor: C.brown }]}>
								<Ionicons name="alert-circle-outline" size={14} color="#fff" />
								<Text style={styles.chipText}>No model loaded</Text>
							</View>
						) : detections.length === 0 ? (
							<View style={[styles.chip, { backgroundColor: "rgba(20,40,31,0.75)" }]}>
								<Ionicons name="scan-outline" size={14} color="#fff" />
								<Text style={styles.chipText}>Scanning…</Text>
							</View>
						) : unhealthy ? (
							<View style={[styles.chip, { backgroundColor: C.danger }]}>
								<Ionicons name="warning-outline" size={14} color="#fff" />
								<Text style={styles.chipText}>Unhealthy ×{unhealthy}</Text>
							</View>
						) : (
							<View style={[styles.chip, { backgroundColor: C.healthy }]}>
								<Ionicons name="checkmark-circle-outline" size={14} color="#fff" />
								<Text style={styles.chipText}>Healthy ×{detections.length}</Text>
							</View>
						)}
					</View>
				) : null}
			</View>

			<View style={styles.hud}>
				<Hud label="Alt" value={fmt(t?.alt, 1, " m")} />
				<Hud label="Speed" value={t?.groundspeed == null ? "–" : `${(t.groundspeed * 3.6).toFixed(0)} km/h`} />
				<Hud label="Sats" value={t?.sats == null ? "–" : `${t.sats}${t.fix != null && t.fix >= 3 ? "" : " ⚠"}`} />
				<Hud label="Battery" value={t?.battery_percent != null ? `${t.battery_percent}%` : fmt(t?.voltage, 1, " V")} />
				<Hud label="Mode" value={t?.mode ? `${t.mode}${t.armed ? " •" : ""}` : "–"} />
			</View>

			<Pressable
				style={styles.pos}
				disabled={t?.lat == null || t?.lon == null}
				onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${t!.lat},${t!.lon}`)}
				accessibilityLabel="Drone position, open in maps"
			>
				<Ionicons name="location" size={14} color={t?.lat != null ? colors.primary : C.muted} />
				<Text style={styles.posText} selectable>
					{t?.lat != null && t?.lon != null ? `${t.lat.toFixed(6)}, ${t.lon.toFixed(6)}` : t?.link ? "waiting for GPS fix" : "no GPS"}
				</Text>
				{t?.lat != null ? <Text style={styles.muted}>Open map ↗</Text> : null}
			</Pressable>

			<View style={styles.footer}>
				<Text style={styles.muted}>
					{t?.link ? "Drone link OK" : t?.pi_reachable ? "Pi reachable • no flight controller link" : "No drone link"}
				</Text>
				<Text style={styles.muted}>
					{status ? `${status.fps} fps${status.model_loaded ? ` • ${status.infer_ms} ms` : ""}` : ""}
				</Text>
			</View>
		</View>
	);
}

function Hud({ label, value }: { label: string; value: string }) {
	return (
		<View style={styles.hudItem}>
			<Text style={styles.hudLabel}>{label}</Text>
			<Text style={styles.hudValue} numberOfLines={1}>
				{value}
			</Text>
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
	row: { flexDirection: "row", alignItems: "center", gap: 8 },
	titleIcon: { width: 26, height: 26, borderRadius: 8, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
	title: { color: C.dark, fontSize: 15, fontWeight: "700" },
	badge: { flexDirection: "row", alignItems: "center", gap: 5, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
	badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#fff" },
	badgeText: { color: "#fff", fontSize: 11, fontWeight: "bold", letterSpacing: 0.5 },
	video: { width: "100%", borderRadius: 14, overflow: "hidden", backgroundColor: C.dark },
	placeholder: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16, gap: 6 },
	placeholderTitle: { color: "#fff", fontSize: 14, fontWeight: "bold", textAlign: "center" },
	placeholderText: { color: "#E7D8C6", fontSize: 12, textAlign: "center" },
	chipWrap: { position: "absolute", top: 10, left: 10 },
	chip: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
	chipText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
	hud: { flexDirection: "row", marginTop: 12, backgroundColor: C.bg, borderRadius: 12, paddingVertical: 10, borderWidth: 1, borderColor: C.border },
	hudItem: { flex: 1, alignItems: "center" },
	hudLabel: { color: C.muted, fontSize: 10 },
	hudValue: { color: C.dark, fontSize: 12, fontWeight: "bold", marginTop: 2 },
	footer: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
	pos: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 8, paddingHorizontal: 10, paddingVertical: 8, backgroundColor: C.bg, borderRadius: 10, borderWidth: 1, borderColor: C.border },
	posText: { flex: 1, color: C.dark, fontSize: 13, fontWeight: "700", fontVariant: ["tabular-nums"] },
	muted: { color: C.muted, fontSize: 12 },
});
