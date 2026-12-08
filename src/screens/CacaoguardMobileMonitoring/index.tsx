import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LiveDroneFeed from "../../components/LiveDroneFeed";
import DetectionPanel from "../../components/DetectionPanel";
import { useLiveFeed } from "../../hooks/useLiveFeed";
import { Badge, Button, Card, Field, Header, KeyValue, notify, ProgressBar, Row, Screen, Section, Segmented } from "../../ui";
import { colors, space, type } from "../../theme";
import HeaderActions from "../../components/HeaderActions";

type Diagnosis = "Healthy" | "Defective" | "Unsure";

export default function CacaoguardMobileMonitoring() {
	const feed = useLiveFeed();
	const [sweepNote, setSweepNote] = useState("");
	const [diagnosis, setDiagnosis] = useState<Diagnosis>("Defective");
	const [fieldNotes, setFieldNotes] = useState("");

	const submitFeedback = () => {
		notify("Feedback submitted", `Ground truth logged as "${diagnosis}".`);
		setFieldNotes("");
	};

	return (
		<Screen>
			<Header title="Monitoring" subtitle="Live UAV feed & farm diagnostics" right={<HeaderActions />} />

			<LiveDroneFeed feed={feed} />
			<DetectionPanel feed={feed} defaultFarm={"Initao Cacao Farm"} />

			<Section title="Target farm overview">
				<Card>
					<View style={styles.farmHead}>
						<View style={styles.farmIcon}>
							<Ionicons name="leaf" size={20} color={colors.primary} />
						</View>
						<View style={{ flex: 1 }}>
							<Text style={type.subtitle}>Initao Cacao Farm</Text>
							<Text style={type.small}>Initao, Misamis Oriental, Philippines</Text>
						</View>
						<Badge label="Active target" tone="success" dot />
					</View>

					<View style={styles.waypoint}>
						<Ionicons name="navigate" size={14} color={colors.info} />
						<Text style={[type.small, { color: colors.info, fontWeight: "600" }]}>Waypoint 3 monitoring</Text>
					</View>

					<Row style={{ marginTop: space.md }}>
						<View style={styles.metric}>
							<Text style={type.label}>Acreage</Text>
							<Text style={styles.metricValue}>12.4 ha</Text>
						</View>
						<View style={[styles.metric, { backgroundColor: colors.dangerSoft, borderColor: "transparent" }]}>
							<Text style={[type.label, { color: colors.danger }]}>Defective pods</Text>
							<Text style={[styles.metricValue, { color: colors.danger }]}>18%</Text>
						</View>
					</Row>

					<View style={{ marginTop: space.sm }}>
						<KeyValue label="Owner" value="Juan Dela Cruz" />
						<KeyValue label="Current risk">
							<Badge label="Low risk" tone="success" />
						</KeyValue>
						<KeyValue label="Last UAV scan" value="Today, 10:14" />
						<KeyValue label="Waypoint" value="Waypoint 3" last />
					</View>

					<View style={{ marginTop: space.md, marginBottom: space.lg }}>
						<View style={styles.barHead}>
							<Text style={type.label}>Defective pods</Text>
							<Text style={[type.label, { color: colors.danger }]}>18%</Text>
						</View>
						<ProgressBar value={18} tone="danger" />
					</View>

					<Field
						label="Sweep note"
						icon="create-outline"
						placeholder="Stable readings across the current monitoring sweep."
						value={sweepNote}
						onChangeText={setSweepNote}
					/>
				</Card>
			</Section>

			<Section title="Log ground truth notes">
				<Card>
					<Text style={[type.label, { color: colors.text, marginBottom: 8 }]}>Diagnosis</Text>
					<Segmented
						options={[
							{ key: "Healthy", label: "Healthy" },
							{ key: "Defective", label: "Defective" },
							{ key: "Unsure", label: "Unsure" },
						]}
						value={diagnosis}
						onChange={setDiagnosis}
						style={{ marginBottom: space.lg }}
					/>
					<Field
						label="Field notes"
						placeholder="Visible black spots expanding rapidly on pods in row 12."
						value={fieldNotes}
						onChangeText={setFieldNotes}
						multiline
					/>
					<Button title="Submit feedback" icon="send" onPress={submitFeedback} />
				</Card>
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	farmHead: { flexDirection: "row", alignItems: "center", gap: 12 },
	farmIcon: {
		width: 44,
		height: 44,
		borderRadius: 14,
		backgroundColor: colors.primarySoft,
		alignItems: "center",
		justifyContent: "center",
	},
	waypoint: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		alignSelf: "flex-start",
		backgroundColor: colors.infoSoft,
		borderRadius: 999,
		paddingHorizontal: 10,
		paddingVertical: 5,
		marginTop: space.md,
	},
	metric: {
		flex: 1,
		backgroundColor: colors.surfaceAlt,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: 14,
		padding: 12,
	},
	metricValue: { fontSize: 22, fontWeight: "800", color: colors.text, marginTop: 4 },
	barHead: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
});
