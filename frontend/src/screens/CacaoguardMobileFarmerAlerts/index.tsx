import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, EmptyState, Header, Screen, Segmented } from "../../ui";
import { colors, space, Tone, tones, type } from "../../theme";
import HeaderActions from "../../components/HeaderActions";

type Level = "Critical" | "Warning" | "Notification";
type FarmAlert = { id: string; level: Level; time: string; title: string; body: string; resolved: boolean };

const LEVEL: Record<Level, { tone: Tone; icon: keyof typeof Ionicons.glyphMap }> = {
	Critical: { tone: "danger", icon: "flame" },
	Warning: { tone: "warning", icon: "water" },
	Notification: { tone: "info", icon: "checkmark-done" },
};

const INITIAL: FarmAlert[] = [
	{
		id: "1",
		level: "Critical",
		time: "15 min ago",
		title: "Pathogen spreading outbreak - Waypoint 5",
		body: "Severe infection parameters of Black Pod Disease detected during autonomous drone analysis. Risk of contamination is high.",
		resolved: false,
	},
	{
		id: "2",
		level: "Warning",
		time: "2h ago",
		title: "Moisture levels elevated",
		body: "Telemetry reports 92% relative humidity in Waypoint 3. High risk of pathogen propagation in humid conditions.",
		resolved: false,
	},
	{
		id: "3",
		level: "Notification",
		time: "1 day ago",
		title: "Scheduled diagnostic run completed",
		body: "UAV autopilot routine successfully audited farm waypoints. No pathogenic signs were found in Waypoint 1.",
		resolved: true,
	},
];

type Filter = "all" | "active" | "resolved";

export default function CacaoguardMobileFarmerAlerts() {
	const [alerts, setAlerts] = useState(INITIAL);
	const [filter, setFilter] = useState<Filter>("all");

	const active = alerts.filter((a) => !a.resolved).length;
	const shown = alerts.filter((a) => filter === "all" || (filter === "resolved") === a.resolved);
	const setResolved = (id: string, resolved: boolean) => setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, resolved } : a)));

	return (
		<Screen>
			<Header title="Farm alerts" subtitle="Stay ahead of pathogens. Alarms driven by crop scans and telemetry." right={<HeaderActions />} />

			<Segmented
				style={{ marginTop: space.lg }}
				value={filter}
				onChange={setFilter}
				options={[
					{ key: "all", label: "All alerts" },
					{ key: "active", label: `Active (${active})` },
					{ key: "resolved", label: "Resolved" },
				]}
			/>

			<View style={{ marginTop: space.lg, gap: space.md }}>
				{shown.length === 0 ? (
					<EmptyState icon="checkmark-done-circle-outline" title="All clear" message="No alerts match this filter." />
				) : (
					shown.map((a) => {
						const l = LEVEL[a.level];
						const t = tones[l.tone];
						return (
							<Card key={a.id} style={[a.resolved && { opacity: 0.75 }]}>
								<View style={styles.head}>
									<View style={[styles.icon, { backgroundColor: t.bg }]}>
										<Ionicons name={l.icon} size={18} color={t.fg} />
									</View>
									<View style={{ flex: 1 }}>
										<Badge label={a.level} tone={l.tone} />
										<Text style={[type.small, { marginTop: 4 }]}>Initao Cacao Farm · {a.time}</Text>
									</View>
								</View>
								<Text style={[type.subtitle, { marginTop: space.md }]}>{a.title}</Text>
								<Text style={[type.body, { color: colors.textMuted, marginTop: 4 }]}>{a.body}</Text>
								<View style={styles.foot}>
									{a.resolved ? (
										<>
											<View style={styles.resolved}>
												<Ionicons name="checkmark-circle" size={16} color={colors.success} />
												<Text style={[type.small, { color: colors.success, fontWeight: "700" }]}>Resolved</Text>
											</View>
											<Button title="Reopen" variant="ghost" size="sm" onPress={() => setResolved(a.id, false)} />
										</>
									) : (
										<Button title="Resolve alert" icon="checkmark" size="sm" onPress={() => setResolved(a.id, true)} style={{ flex: 1 }} />
									)}
								</View>
							</Card>
						);
					})
				)}
			</View>

			<View style={styles.archive}>
				<Ionicons name="archive-outline" size={14} color={colors.textMuted} />
				<Text style={type.small}>Older alerts are archived automatically after 30 days.</Text>
			</View>
		</Screen>
	);
}

const styles = StyleSheet.create({
	head: { flexDirection: "row", alignItems: "center", gap: 12 },
	icon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
	foot: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: space.md,
		paddingTop: space.md,
		borderTopWidth: 1,
		borderTopColor: colors.border,
	},
	resolved: { flexDirection: "row", alignItems: "center", gap: 6 },
	archive: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, marginTop: space.xl },
});
