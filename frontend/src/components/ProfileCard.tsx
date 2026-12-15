import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, space } from "../theme";

// Identity banner at the top of the admin and farmer profile screens.
export default function ProfileCard({
	initials,
	name,
	email,
	role,
	stats,
}: {
	initials: string;
	name: string;
	email: string;
	role: string;
	stats: { label: string; value: string }[];
}) {
	return (
		<LinearGradient colors={[colors.primaryDark, colors.primary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
			<View style={styles.blob} />
			<View style={styles.top}>
				<View style={styles.avatar}>
					<Text style={styles.initials}>{initials}</Text>
				</View>
				<View style={{ flex: 1 }}>
					<Text style={styles.name}>{name}</Text>
					<Text style={styles.email}>{email}</Text>
					<View style={styles.role}>
						<Ionicons name="shield-checkmark" size={11} color={colors.primary} />
						<Text style={styles.roleText}>{role}</Text>
					</View>
				</View>
			</View>
			<View style={styles.stats}>
				{stats.map((s, i) => (
					<View key={s.label} style={[styles.stat, i > 0 && styles.statDivider]}>
						<Text style={styles.statValue}>{s.value}</Text>
						<Text style={styles.statLabel}>{s.label}</Text>
					</View>
				))}
			</View>
		</LinearGradient>
	);
}

const styles = StyleSheet.create({
	card: { borderRadius: radius.lg, padding: space.xl, marginTop: space.lg, overflow: "hidden" },
	blob: {
		position: "absolute",
		width: 160,
		height: 160,
		borderRadius: 80,
		right: -50,
		top: -60,
		backgroundColor: "rgba(255,255,255,0.08)",
	},
	top: { flexDirection: "row", alignItems: "center", gap: 14 },
	avatar: {
		width: 60,
		height: 60,
		borderRadius: 30,
		backgroundColor: colors.accentSoft,
		alignItems: "center",
		justifyContent: "center",
		borderWidth: 3,
		borderColor: "rgba(255,255,255,0.25)",
	},
	initials: { color: colors.accent, fontSize: 22, fontWeight: "800" },
	name: { color: "#fff", fontSize: 18, fontWeight: "800" },
	email: { color: colors.textOnDarkMuted, fontSize: 13, marginTop: 2 },
	role: {
		flexDirection: "row",
		alignItems: "center",
		gap: 4,
		alignSelf: "flex-start",
		backgroundColor: colors.primarySoft,
		borderRadius: 999,
		paddingHorizontal: 8,
		paddingVertical: 3,
		marginTop: 8,
	},
	roleText: { color: colors.primary, fontSize: 11, fontWeight: "700" },
	stats: {
		flexDirection: "row",
		marginTop: space.lg,
		backgroundColor: "rgba(255,255,255,0.1)",
		borderRadius: 14,
		paddingVertical: 12,
	},
	stat: { flex: 1, alignItems: "center" },
	statDivider: { borderLeftWidth: 1, borderLeftColor: "rgba(255,255,255,0.15)" },
	statValue: { color: "#fff", fontSize: 15, fontWeight: "800" },
	statLabel: { color: colors.textOnDarkMuted, fontSize: 11, marginTop: 2 },
});
