import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Card, Header, ProgressBar, Row, Screen, Section, StatCard } from "../../ui";
import { colors, space, Tone, type } from "../../theme";
import HeaderActions from "../../components/HeaderActions";
import FleetCard from "../../components/FleetCard";
import { useDrones } from "../../context/DroneContext";

const ALERTS: { label: string; tone: Tone; icon: keyof typeof Ionicons.glyphMap; time: string; where: string }[] = [
	{ label: "Defective pods", tone: "danger", icon: "warning", time: "12m ago", where: "Waypoint 3, Initao Cacao Farm" },
	{ label: "Healthy", tone: "success", icon: "checkmark-circle", time: "1h ago", where: "Waypoint 3, Initao Cacao Farm" },
];

const SECTORS = [
	{ name: "Sector Alpha", range: "Acre 1–12", risk: 82 },
	{ name: "Sector Bravo", range: "Acre 13–24", risk: 54 },
];

export default function CacaoguardMobileDashboard({ navigation }: any) {
	const { drones } = useDrones();
	const live = drones.filter((d) => d.video_live).length;
	return (
		<Screen>
			<Header
				title="Dashboard"
				subtitle="Cacao plantation health overview"
				right={<HeaderActions />}
			/>

			<Row style={{ marginTop: space.lg }}>
				<StatCard label="Target farm" value="1" caption="3 active sectors" icon="leaf" />
				<StatCard label="UAV scans" value="156" caption="+12 today" icon="airplane" tone="info" />
			</Row>
			<Row style={{ marginTop: space.md }}>
				<StatCard label="Defective pods" value="42" caption="18 high severity" icon="bug" tone="danger" />
				<StatCard label="Farm health" value="74%" caption="Target is >80%" icon="heart" highlight />
			</Row>

			<Row style={{ marginTop: space.md }} gap={space.sm}>
				<View style={styles.status}>
					<View style={[styles.statusDot, { backgroundColor: colors.warning }]} />
					<Text style={styles.statusText}>Alert level: Medium</Text>
				</View>
				<View style={styles.status}>
					<Ionicons name="airplane" size={13} color={colors.info} />
					<Text style={styles.statusText}>{drones.length ? `${drones.length} drone${drones.length === 1 ? "" : "s"} · ${live} live` : "Drones…"}</Text>
				</View>
			</Row>

			<FleetCard />

			<Section title="Active alerts" action="See all" onAction={() => navigation.navigate("Alerts")}>
				<Card style={{ paddingVertical: 4 }}>
					{ALERTS.map((a, i) => (
						<View key={i} style={[styles.alert, i === ALERTS.length - 1 && { borderBottomWidth: 0 }]}>
							<View style={[styles.alertIcon, { backgroundColor: a.tone === "danger" ? colors.dangerSoft : colors.successSoft }]}>
								<Ionicons name={a.icon} size={18} color={a.tone === "danger" ? colors.danger : colors.success} />
							</View>
							<View style={{ flex: 1 }}>
								<Text style={[type.body, { fontWeight: "700" }]}>{a.where}</Text>
								<Row gap={8} style={{ alignItems: "center", marginTop: 4 }}>
									<Badge label={a.label} tone={a.tone} />
									<Text style={type.small}>{a.time}</Text>
								</Row>
							</View>
						</View>
					))}
				</Card>
			</Section>

			<Section title="Waypoint risk severity">
				<Card>
					{SECTORS.map((s, i) => (
						<View key={s.name} style={i > 0 && { marginTop: space.lg }}>
							<View style={styles.sectorHead}>
								<View>
									<Text style={[type.body, { fontWeight: "700" }]}>{s.name}</Text>
									<Text style={type.small}>{s.range}</Text>
								</View>
								<Text style={[type.subtitle, { color: s.risk >= 75 ? colors.danger : colors.warning }]}>{s.risk}%</Text>
							</View>
							<ProgressBar value={s.risk} tone={s.risk >= 75 ? "danger" : "warning"} />
						</View>
					))}
				</Card>
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	status: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		backgroundColor: colors.surface,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: 999,
		paddingVertical: 9,
		paddingHorizontal: 12,
	},
	statusDot: { width: 8, height: 8, borderRadius: 4 },
	statusText: { color: colors.text, fontSize: 12, fontWeight: "700" },
	alert: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
	alertIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
	sectorHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 },
});
