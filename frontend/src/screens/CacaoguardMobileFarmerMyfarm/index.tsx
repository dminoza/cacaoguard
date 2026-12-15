import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, Field, Header, notify, ProgressBar, Row, Screen, Section, SelectField } from "../../ui";
import { colors, space, type } from "../../theme";
import HeaderActions from "../../components/HeaderActions";

// Circular score badge built from plain views (no SVG dependency).
function ScoreRing({ value }: { value: number }) {
	const tone = value >= 75 ? colors.success : value >= 50 ? colors.warning : colors.danger;
	return (
		<View style={[styles.ring, { borderColor: tone }]}>
			<Text style={[styles.ringValue, { color: tone }]}>{value}%</Text>
			<Text style={styles.ringLabel}>health</Text>
		</View>
	);
}

export default function CacaoguardMobileFarmerMyfarm({ navigation }: any) {
	const [notes, setNotes] = useState("");

	return (
		<Screen>
			<Header title="My farm" subtitle="Manage your blocks, crop parameters and treatment reports" right={<HeaderActions />} />

			<Card style={{ marginTop: space.lg }}>
				<View style={styles.farmHead}>
					<View style={{ flex: 1, gap: 8 }}>
						<Text style={type.title}>Initao Cacao Farm</Text>
						<Badge label="Moderate risk" tone="warning" dot />
					</View>
					<ScoreRing value={65} />
				</View>

				<View style={styles.facts}>
					<Fact icon="person-outline" label="Owner" value="Juan Dela Cruz" />
					<Fact icon="location-outline" label="Location" value="Initao, Misamis Oriental" />
					<Fact icon="resize-outline" label="Size" value="8.3 hectares" />
				</View>

				<View style={styles.note}>
					<Ionicons name="pulse" size={14} color={colors.info} />
					<Text style={[type.small, { flex: 1 }]}>Farm health score is based on the real-time pathogen load of drone diagnostic scans.</Text>
				</View>
			</Card>

			<Section title="Farm waypoints">
				<Card style={{ borderColor: colors.dangerSoft }}>
					<View style={styles.wpHead}>
						<View style={{ flex: 1 }}>
							<Text style={type.subtitle}>Waypoint 5</Text>
							<Text style={[type.small, { color: colors.danger, fontWeight: "700" }]}>Severe risk</Text>
						</View>
						<Badge label="25% health" tone="danger" />
					</View>
					<ProgressBar value={25} tone="danger" />
					<Row style={{ justifyContent: "space-between", marginTop: 10 }}>
						<Text style={type.small}>Last scanned: 1d ago</Text>
						<Text style={[type.small, { color: colors.danger, fontWeight: "700" }]}>Affected: 2.4 ha</Text>
					</Row>
				</Card>
			</Section>

			<Section title="Quick actions">
				<Button title="Request UAV scan" icon="airplane" onPress={() => notify("Scan requested", "A UAV scan of Initao Cacao Farm has been requested.")} />
				<Row style={{ marginTop: space.md }}>
					<Button title="Scan history" icon="time-outline" variant="outline" onPress={() => navigation.navigate("History")} style={{ flex: 1 }} />
					<Button
						title="Report issue"
						icon="alert-circle-outline"
						variant="danger"
						onPress={() => notify("Urgent issue", "Your report was sent to the farm administrator.")}
						style={{ flex: 1 }}
					/>
				</Row>
			</Section>

			<Section title="Ground feedback report">
				<Card>
					<SelectField label="Farm name" value="Initao Cacao Farm" />
					<SelectField label="Infection confirmation" value="Confirmed severe (Black Pod)" />
					<SelectField label="Treatment status" value="Fungicide applied" />
					<Field
						label="Notes & observations"
						placeholder="Fungicide applied to Waypoint 5 this morning. Will monitor closely over the next 48h."
						value={notes}
						onChangeText={setNotes}
						multiline
					/>
					<Button
						title="Submit feedback"
						icon="send"
						onPress={() => {
							notify("Feedback submitted", "Thank you — your ground report was saved.");
							setNotes("");
						}}
					/>
				</Card>
			</Section>
		</Screen>
	);
}

function Fact({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
	return (
		<View style={styles.fact}>
			<Ionicons name={icon} size={16} color={colors.textMuted} />
			<Text style={[type.small, { width: 70 }]}>{label}</Text>
			<Text style={[type.body, { fontWeight: "600", flex: 1 }]}>{value}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	farmHead: { flexDirection: "row", alignItems: "center", gap: 12 },
	ring: {
		width: 84,
		height: 84,
		borderRadius: 42,
		borderWidth: 7,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.surface,
	},
	ringValue: { fontSize: 20, fontWeight: "800" },
	ringLabel: { fontSize: 10, color: colors.textMuted, marginTop: -2 },
	facts: { marginTop: space.lg, gap: 10 },
	fact: { flexDirection: "row", alignItems: "center", gap: 8 },
	note: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
		backgroundColor: colors.infoSoft,
		borderRadius: 12,
		padding: 12,
		marginTop: space.lg,
	},
	wpHead: { flexDirection: "row", alignItems: "center", marginBottom: space.md },
});
