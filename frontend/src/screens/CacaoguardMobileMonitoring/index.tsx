import React, { useState } from "react";
import LiveDroneFeed from "../../components/LiveDroneFeed";
import DetectionPanel from "../../components/DetectionPanel";
import MissionPanel from "../../components/MissionPanel";
import HeaderActions from "../../components/HeaderActions";
import DronePicker from "../../components/DronePicker";
import { useDrones } from "../../context/DroneContext";
import { useLiveFeed } from "../../hooks/useLiveFeed";
import { Button, Card, Field, Header, notify, Screen, Section, Segmented } from "../../ui";
import { colors, space, type } from "../../theme";
import { Text } from "react-native";

type Diagnosis = "Healthy" | "Defective" | "Unsure";

// Monitor: plan and fly the drone's waypoint mission, watch the camera and the pod-health detection.
export default function CacaoguardMobileMonitoring() {
	const feed = useLiveFeed();
	const { droneId, drone } = useDrones();
	const [mapTouch, setMapTouch] = useState(false);
	const [diagnosis, setDiagnosis] = useState<Diagnosis>("Defective");
	const [fieldNotes, setFieldNotes] = useState("");

	const submitFeedback = () => {
		notify("Feedback submitted", `Ground truth logged as "${diagnosis}".`);
		setFieldNotes("");
	};

	return (
		<Screen scrollEnabled={!mapTouch}>
			<Header
				title="Monitoring"
				subtitle={drone ? `${drone.name}: waypoints, live feed & pod diagnostics` : "Drone waypoints, live feed & pod diagnostics"}
				right={<HeaderActions />}
			/>
			<DronePicker />

			<MissionPanel key={droneId ?? "none"} telemetry={feed.message?.telemetry} serverConnected={feed.connected} onMapTouch={setMapTouch} />

			<Section title="Live camera & pod scan">
				<LiveDroneFeed feed={feed} />
				<DetectionPanel feed={feed} defaultFarm={"Initao Cacao Farm"} />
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
