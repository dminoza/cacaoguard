import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, Header, healthTone, notify, ProgressBar, Row, Screen, Section } from "../../ui";
import { colors, space, tones, type } from "../../theme";

const WAYPOINTS = [
	{ name: "Waypoint 1", health: 98 },
	{ name: "Waypoint 2", health: 91 },
	{ name: "Waypoint 3", health: 85 },
	{ name: "Waypoint 5", health: 79 },
	{ name: "Waypoint 6", health: 54 },
	{ name: "Waypoint 7", health: 38 },
];

// defective-pod % per month, newest last
const TREND = [
	{ m: "May", v: 22 },
	{ m: "Jun", v: 26 },
	{ m: "Jul", v: 19 },
	{ m: "Aug", v: 17 },
	{ m: "Sep", v: 15 },
	{ m: "Oct", v: 14 },
];

export default function CacaoguardMobileFarmDetail({ navigation }: any) {
	const max = Math.max(...TREND.map((t) => t.v));
	return (
		<Screen tabs={false}>
			<Header
				title="Initao Cacao Farm"
				subtitle="Owner: Juan Dela Cruz"
				onBack={() => navigation.goBack()}
				right={<Button title="Edit" icon="create-outline" variant="outline" size="sm" onPress={() => notify("Edit farm", "Farm editing is coming soon.")} />}
			/>

			<Row style={{ marginTop: space.md, alignItems: "center" }} gap={8}>
				<Badge label="Low risk" tone="success" dot />
				<Badge label="12.5 ha" tone="neutral" icon="resize-outline" />
				<Badge label="Health index 82%" tone="primary" icon="heart" />
			</Row>

			<Section title="Waypoint health map">
				<View style={styles.grid}>
					{WAYPOINTS.map((w) => {
						const tone = healthTone(w.health);
						const defective = w.health < 60;
						return (
							<Card key={w.name} style={styles.wp}>
								<View style={styles.wpHead}>
									<Text style={[type.body, { fontWeight: "700" }]}>{w.name}</Text>
									<Text style={[type.subtitle, { color: tones[tone].fg }]}>{w.health}%</Text>
								</View>
								<ProgressBar value={w.health} tone={tone} height={6} />
								<View style={styles.wpFoot}>
									<Ionicons name={defective ? "warning" : "checkmark-circle"} size={12} color={defective ? colors.danger : colors.success} />
									<Text style={type.small}>{defective ? "Defective" : "Healthy"} · Today</Text>
								</View>
							</Card>
						);
					})}
				</View>
			</Section>

			<Section title="Health trend">
				<Card>
					<Text style={type.small}>Defective pod rate over the last 6 months</Text>
					<View style={styles.chart}>
						{TREND.map((t, i) => {
							const last = i === TREND.length - 1;
							return (
								<View key={t.m} style={styles.barCol}>
									<Text style={[styles.barValue, last && { color: colors.primary }]}>{t.v}%</Text>
									<View style={[styles.bar, { height: (t.v / max) * 90, backgroundColor: last ? colors.primary : colors.primarySoft }]} />
									<Text style={[styles.barLabel, last && { color: colors.text, fontWeight: "700" }]}>{t.m}</Text>
								</View>
							);
						})}
					</View>
					<View style={styles.trendNote}>
						<Ionicons name="trending-down" size={16} color={colors.success} />
						<Text style={[type.small, { color: colors.success, fontWeight: "700" }]}>Stabilizing · defective 14%</Text>
					</View>
				</Card>
			</Section>

			<Section title="Recent farm alerts">
				<Card style={{ paddingVertical: 4 }}>
					<AlertRow tone="danger" label="Defective pods" text="Waypoint 3 · Defective pod alert" />
					<AlertRow tone="success" label="Healthy" text="Waypoint 2 · Healthy scan" last />
				</Card>
			</Section>
		</Screen>
	);
}

function AlertRow({ tone, label, text, last }: { tone: "danger" | "success"; label: string; text: string; last?: boolean }) {
	return (
		<View style={[styles.alert, last && { borderBottomWidth: 0 }]}>
			<View style={[styles.alertBar, { backgroundColor: tones[tone].fg }]} />
			<View style={{ flex: 1, gap: 4 }}>
				<Badge label={label} tone={tone} />
				<Text style={[type.body, { fontWeight: "600" }]}>{text}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	grid: { flexDirection: "row", flexWrap: "wrap", gap: space.md },
	wp: { flexBasis: "47%", flexGrow: 1, padding: 14 },
	wpHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
	wpFoot: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 8 },
	chart: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", height: 140, marginTop: space.lg },
	barCol: { flex: 1, alignItems: "center", justifyContent: "flex-end", gap: 6 },
	bar: { width: 22, borderRadius: 6 },
	barValue: { fontSize: 10, fontWeight: "700", color: colors.textMuted },
	barLabel: { fontSize: 11, color: colors.textMuted },
	trendNote: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		alignSelf: "flex-start",
		backgroundColor: colors.successSoft,
		borderRadius: 999,
		paddingHorizontal: 10,
		paddingVertical: 5,
		marginTop: space.lg,
	},
	alert: { flexDirection: "row", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
	alertBar: { width: 4, borderRadius: 2 },
});
