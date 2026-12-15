import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme";

// Brand banner at the top of the sign-in, sign-up and reset screens.
export default function AuthHero({ compact = false }: { compact?: boolean }) {
	return (
		<LinearGradient
			colors={[colors.primaryDark, colors.primary, colors.primaryLight]}
			start={{ x: 0, y: 0 }}
			end={{ x: 1, y: 1 }}
			style={[styles.hero, compact && { paddingVertical: 22 }]}
		>
			{/* soft decorative circles */}
			<View style={[styles.blob, { width: 180, height: 180, top: -60, right: -50 }]} />
			<View style={[styles.blob, { width: 110, height: 110, bottom: -40, left: -30, backgroundColor: "rgba(180,106,60,0.25)" }]} />

			<View style={styles.logo}>
				<Ionicons name="leaf" size={compact ? 22 : 28} color={colors.primary} />
			</View>
			<Text style={[styles.brand, compact && { fontSize: 22 }]}>CacaoGuard</Text>
			{!compact ? <Text style={styles.tagline}>UAV pod-health monitoring for cacao farms</Text> : null}
			{!compact ? (
				<View style={styles.chips}>
					<Chip icon="airplane" label="Drone scans" />
					<Chip icon="scan" label="AI detection" />
					<Chip icon="location" label="GPS mapped" />
				</View>
			) : null}
		</LinearGradient>
	);
}

function Chip({ icon, label }: { icon: keyof typeof Ionicons.glyphMap; label: string }) {
	return (
		<View style={styles.chip}>
			<Ionicons name={icon} size={12} color="#fff" />
			<Text style={styles.chipText}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	hero: {
		borderRadius: radius.xl,
		paddingVertical: 36,
		paddingHorizontal: 24,
		alignItems: "center",
		overflow: "hidden",
		marginTop: 12,
	},
	blob: { position: "absolute", borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)" },
	logo: {
		width: 60,
		height: 60,
		borderRadius: 20,
		backgroundColor: "#fff",
		alignItems: "center",
		justifyContent: "center",
		marginBottom: 12,
	},
	brand: { color: "#fff", fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
	tagline: { color: colors.textOnDarkMuted, fontSize: 14, marginTop: 4, textAlign: "center" },
	chips: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 6, marginTop: 18 },
	chip: {
		flexDirection: "row",
		alignItems: "center",
		gap: 4,
		backgroundColor: "rgba(255,255,255,0.14)",
		borderRadius: 999,
		paddingHorizontal: 10,
		paddingVertical: 5,
	},
	chipText: { color: "#fff", fontSize: 11, fontWeight: "600" },
});
