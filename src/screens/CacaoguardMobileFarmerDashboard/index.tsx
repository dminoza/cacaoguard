import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Card, Header, healthTone, IconButton, ProgressBar, Row, Screen, Section, StatCard } from "../../ui";
import { colors, space, tones, type } from "../../theme";

const WAYPOINTS = [
	{ name: "Waypoint 1", score: 82, risk: "Low risk" },
	{ name: "Waypoint 5", score: 56, risk: "Moderate risk" },
];

const SCANS = [
	{ where: "Waypoint 3", when: "Today", healthy: false, conf: 98 },
	{ where: "Waypoint 2", when: "Today", healthy: true, conf: 94 },
	{ where: "Waypoint 1", when: "Yesterday", healthy: false, conf: 99 },
];

export default function CacaoguardMobileFarmerDashboard({ navigation }: any) {
	return (
		<Screen>
			<Header
				title="Welcome, Juan"
				subtitle="Here is an overview of your farm health"
				right={<IconButton icon="notifications-outline" label="Alerts" badge onPress={() => navigation.navigate("Alerts")} />}
			/>

			<Row style={{ marginTop: space.lg }}>
				<StatCard label="My target farm" value="1" caption="Initao Cacao Farm" icon="leaf" highlight />
				<StatCard label="Active alerts" value="1" caption="1 warning reported" icon="warning" tone="warning" />
			</Row>

			<Section title="Latest alert" action="View all" onAction={() => navigation.navigate("Alerts")}>
				<Card style={styles.alert}>
					<View style={[styles.alertIcon]}>
						<Ionicons name="warning" size={20} color={colors.warning} />
					</View>
					<View style={{ flex: 1 }}>
						<Row gap={8} style={{ alignItems: "center" }}>
							<Badge label="Warning" tone="warning" />
							<Text style={type.small}>1h ago</Text>
						</Row>
						<Text style={[type.body, { fontWeight: "700", marginTop: 6 }]}>Outbreak in Waypoint 3, Initao Cacao Farm</Text>
					</View>
				</Card>
			</Section>

			<Section title="My farm health" action="My farm" onAction={() => navigation.navigate("MyFarm")}>
				<View style={{ gap: space.md }}>
					{WAYPOINTS.map((w) => {
						const tone = healthTone(w.score);
						return (
							<Card key={w.name}>
								<View style={styles.wpHead}>
									<View style={{ flex: 1 }}>
										<Text style={type.small}>Initao Cacao Farm</Text>
										<Text style={type.subtitle}>{w.name}</Text>
									</View>
									<Badge label={w.risk} tone={tone} dot />
								</View>
								<View style={styles.scoreRow}>
									<Text style={type.label}>Health score</Text>
									<Text style={[type.subtitle, { color: tones[tone].fg }]}>{w.score}%</Text>
								</View>
								<ProgressBar value={w.score} tone={tone} />
							</Card>
						);
					})}
				</View>
			</Section>

			<Section title="Recent scan results" action="History" onAction={() => navigation.navigate("History")}>
				<Card style={{ paddingVertical: 4 }}>
					{SCANS.map((s, i) => (
						<View key={i} style={[styles.scan, i === SCANS.length - 1 && { borderBottomWidth: 0 }]}>
							<View style={[styles.scanIcon, { backgroundColor: s.healthy ? colors.successSoft : colors.dangerSoft }]}>
								<Ionicons name={s.healthy ? "leaf" : "bug"} size={16} color={s.healthy ? colors.success : colors.danger} />
							</View>
							<View style={{ flex: 1 }}>
								<Text style={[type.body, { fontWeight: "700" }]}>Initao Cacao Farm</Text>
								<Text style={type.small}>
									{s.where} · {s.when}
								</Text>
							</View>
							<View style={{ alignItems: "flex-end", gap: 4 }}>
								<Badge label={s.healthy ? "Healthy" : "Defective"} tone={s.healthy ? "success" : "danger"} />
								<Text style={type.small}>{s.conf}% AI conf.</Text>
							</View>
						</View>
					))}
				</Card>
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	alert: { flexDirection: "row", alignItems: "center", gap: 12, borderColor: colors.warningSoft, backgroundColor: "#FFFCF5" },
	alertIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.warningSoft, alignItems: "center", justifyContent: "center" },
	wpHead: { flexDirection: "row", alignItems: "center", marginBottom: space.md },
	scoreRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
	scan: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
	scanIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
});
