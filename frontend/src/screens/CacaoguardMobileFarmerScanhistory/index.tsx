import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Card, EmptyState, Field, Header, ProgressBar, Row, Screen, Section, Segmented } from "../../ui";
import { colors, space, type } from "../../theme";
import HeaderActions from "../../components/HeaderActions";

type Run = { id: string; when: string; waypoint: string; area: string; healthy: boolean; conf: number };

const RUNS: Run[] = [
	{ id: "1", when: "Oct 24, 09:12 AM", waypoint: "Waypoint 3", area: "1.1 ha", healthy: false, conf: 91 },
	{ id: "2", when: "Oct 24, 08:44 AM", waypoint: "Waypoint 1", area: "0.0 ha", healthy: true, conf: 98 },
	{ id: "3", when: "Oct 23, 2:05 PM", waypoint: "Waypoint 2", area: "0.2 ha", healthy: true, conf: 94 },
	{ id: "4", when: "Oct 22, 11:44 AM", waypoint: "Waypoint 5", area: "0.8 ha", healthy: false, conf: 88 },
	{ id: "5", when: "Oct 20, 08:30 AM", waypoint: "Waypoint 1", area: "0.0 ha", healthy: true, conf: 99 },
];

type Filter = "all" | "healthy" | "defective";

export default function CacaoguardMobileFarmerScanhistory() {
	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<Filter>("all");

	const healthy = RUNS.filter((r) => r.healthy).length;
	const defective = RUNS.length - healthy;
	const q = query.trim().toLowerCase();
	const shown = RUNS.filter(
		(r) =>
			(filter === "all" || (filter === "healthy") === r.healthy) &&
			(!q || `${r.waypoint} ${r.when} initao cacao farm ${r.healthy ? "healthy" : "defective"}`.toLowerCase().includes(q)),
	);

	return (
		<Screen>
			<Header title="Scan history" subtitle="Review diagnostic datasets captured by UAV flights" right={<HeaderActions />} />

			<View style={{ marginTop: space.lg }}>
				<Field
					icon="search"
					placeholder="Search diagnostic runs…"
					value={query}
					onChangeText={setQuery}
					autoCapitalize="none"
					returnKeyType="search"
				/>
			</View>

			<Row>
				<Summary label="Healthy" value={healthy} tone={colors.success} bg={colors.successSoft} icon="leaf" />
				<Summary label="Defective" value={defective} tone={colors.danger} bg={colors.dangerSoft} icon="bug" />
			</Row>

			<Section title="Completed UAV runs">
				<Segmented
					value={filter}
					onChange={setFilter}
					options={[
						{ key: "all", label: `All (${RUNS.length})` },
						{ key: "healthy", label: "Healthy" },
						{ key: "defective", label: "Defective" },
					]}
					style={{ marginBottom: space.md }}
				/>
				{shown.length === 0 ? (
					<EmptyState icon="search" title="No matching runs" message="Try a different search or filter." />
				) : (
					<View style={{ gap: space.md }}>
						{shown.map((r) => (
							<Card key={r.id}>
								<View style={styles.head}>
									<View style={styles.when}>
										<Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
										<Text style={type.small}>{r.when}</Text>
									</View>
									<Badge label={r.healthy ? "Healthy" : "Defective"} tone={r.healthy ? "success" : "danger"} dot />
								</View>
								<Text style={[type.subtitle, { marginTop: 8 }]}>Initao Cacao Farm</Text>
								<Text style={type.small}>
									{r.waypoint} · Affected area: {r.area}
								</Text>
								<View style={styles.conf}>
									<Text style={[type.label, { width: 90 }]}>AI confidence</Text>
									<View style={{ flex: 1 }}>
										<ProgressBar value={r.conf} tone="info" height={6} />
									</View>
									<Text style={[type.label, { color: colors.text, width: 36, textAlign: "right" }]}>{r.conf}%</Text>
								</View>
							</Card>
						))}
					</View>
				)}
			</Section>
		</Screen>
	);
}

function Summary({ label, value, tone, bg, icon }: { label: string; value: number; tone: string; bg: string; icon: keyof typeof Ionicons.glyphMap }) {
	return (
		<View style={[styles.summary, { backgroundColor: bg }]}>
			<View style={styles.summaryIcon}>
				<Ionicons name={icon} size={16} color={tone} />
			</View>
			<View>
				<Text style={[styles.summaryValue, { color: tone }]}>{value}</Text>
				<Text style={[type.overline, { color: tone }]}>{label}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	summary: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 18, padding: space.lg },
	summaryIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.7)", alignItems: "center", justifyContent: "center" },
	summaryValue: { fontSize: 24, fontWeight: "800" },
	head: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
	when: { flexDirection: "row", alignItems: "center", gap: 5 },
	conf: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: space.md },
});
