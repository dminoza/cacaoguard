import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, EmptyState, Header, Screen, Segmented } from "../../ui";
import { colors, space, tones, type } from "../../theme";

type Status = "new" | "acknowledged" | "resolved";
type Kind = "defective" | "info";
type AlertItem = { id: string; farm: string; time: string; message: string; kind: Kind; status: Status };

const INITIAL: AlertItem[] = [
	{
		id: "1",
		farm: "Initao Cacao Farm",
		time: "2 hours ago",
		message: "Severe Black Pod detected in Waypoint 2 - 45% pod area affected. Immediate fungicide application recommended.",
		kind: "defective",
		status: "new",
	},
	{
		id: "2",
		farm: "Initao Cacao Farm",
		time: "5 hours ago",
		message: "Moderate infection spreading in Waypoint 1. Schedule immediate field diagnostic run and verify spread.",
		kind: "defective",
		status: "new",
	},
	{
		id: "3",
		farm: "Initao Cacao Farm",
		time: "1 day ago",
		message: "Mild symptoms detected in Waypoint 1. Monitored continuously over next 48 hours. Spread currently contained.",
		kind: "defective",
		status: "acknowledged",
	},
	{
		id: "4",
		farm: "Initao Cacao Farm",
		time: "1 day ago",
		message: "Rising regional humidity levels may increase disease risk. Preventive canopy airing recommended.",
		kind: "info",
		status: "acknowledged",
	},
];

type Filter = "all" | "defective" | "info" | "acknowledged" | "resolved";

export default function CacaoguardMobileAlerts({ navigation }: any) {
	const [alerts, setAlerts] = useState(INITIAL);
	const [filter, setFilter] = useState<Filter>("all");

	const active = alerts.filter((a) => a.status !== "resolved").length;
	const shown = alerts.filter((a) =>
		filter === "all"
			? a.status !== "resolved"
			: filter === "acknowledged" || filter === "resolved"
				? a.status === filter
				: a.kind === filter && a.status !== "resolved",
	);
	const setStatus = (id: string, status: Status) => setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

	return (
		<Screen tabs={false}>
			<Header
				onBack={() => navigation.goBack()}
				title="Active alerts"
				subtitle={active ? `${active} active alert${active === 1 ? "" : "s"} requiring attention` : "All caught up"}
			/>

			<Segmented
				style={{ marginTop: space.lg }}
				value={filter}
				onChange={setFilter}
				options={[
					{ key: "all", label: `All (${active})` },
					{ key: "defective", label: "Defective" },
					{ key: "info", label: "Info" },
					{ key: "acknowledged", label: "Acknowledged" },
					{ key: "resolved", label: "Resolved" },
				]}
			/>

			<View style={{ marginTop: space.lg, gap: space.md }}>
				{shown.length === 0 ? (
					<EmptyState icon="checkmark-done-circle-outline" title="Nothing here" message="No alerts match this filter." />
				) : (
					shown.map((a) => <AlertCard key={a.id} alert={a} onStatus={(s) => setStatus(a.id, s)} />)
				)}
			</View>
		</Screen>
	);
}

function AlertCard({ alert: a, onStatus }: { alert: AlertItem; onStatus: (s: Status) => void }) {
	const tone = a.kind === "defective" ? "danger" : "info";
	return (
		<Card style={styles.card}>
			<View style={[styles.stripe, { backgroundColor: a.status === "resolved" ? colors.borderStrong : tones[tone].fg }]} />
			<View style={styles.head}>
				<View style={[styles.icon, { backgroundColor: tones[tone].bg }]}>
					<Ionicons name={a.kind === "defective" ? "bug" : "information-circle"} size={18} color={tones[tone].fg} />
				</View>
				<View style={{ flex: 1 }}>
					<Text style={type.subtitle}>{a.farm}</Text>
					<Text style={type.small}>{a.time}</Text>
				</View>
				{a.status === "new" ? <Badge label="NEW" tone="accent" /> : null}
				{a.status === "acknowledged" ? <Badge label="Acknowledged" tone="neutral" /> : null}
				{a.status === "resolved" ? <Badge label="Resolved" tone="success" icon="checkmark" /> : null}
			</View>

			<Text style={[type.body, { marginTop: space.md, color: colors.textMuted }]}>{a.message}</Text>

			<View style={styles.foot}>
				<Badge label={a.kind === "defective" ? "Defective" : "Info"} tone={tone} />
				{a.status !== "resolved" ? (
					<View style={{ flexDirection: "row", gap: 8 }}>
						{a.status === "new" ? <Button title="Acknowledge" variant="outline" size="sm" onPress={() => onStatus("acknowledged")} /> : null}
						<Button title="Resolve" icon="checkmark" size="sm" onPress={() => onStatus("resolved")} />
					</View>
				) : (
					<Button title="Reopen" variant="ghost" size="sm" icon="refresh" onPress={() => onStatus("new")} />
				)}
			</View>
		</Card>
	);
}

const styles = StyleSheet.create({
	card: { overflow: "hidden", paddingLeft: 20 },
	stripe: { position: "absolute", left: 0, top: 0, bottom: 0, width: 4 },
	head: { flexDirection: "row", alignItems: "center", gap: 12 },
	icon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
	foot: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: space.md,
		paddingTop: space.md,
		borderTopWidth: 1,
		borderTopColor: colors.border,
	},
});
