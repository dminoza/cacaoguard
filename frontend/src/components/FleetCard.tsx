import React, { useContext } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";
import { droneStatus, droneTone, useDrones } from "../context/DroneContext";
import { isAdmin } from "../services/api";
import { Badge, Card, Section } from "../ui";
import { colors, tones, type } from "../theme";

// Every drone and what it is doing now. Tap one to watch it on Monitoring.
export default function FleetCard() {
	const navigation = useNavigation<any>();
	const { user } = useContext(AuthContext);
	const { drones, droneId, select, error } = useDrones();
	return (
		<Section
			title={`Drones (${drones.length})`}
			action={isAdmin(user) ? "Manage" : undefined}
			onAction={() => navigation.navigate("Drones")}
		>
			<Card style={{ paddingVertical: 4 }}>
				{!drones.length ? (
					<Text style={[type.small, { paddingVertical: 12 }]}>{error ?? "Loading drones…"}</Text>
				) : (
					drones.map((d, i) => (
						<Pressable
							key={d.id}
							onPress={() => {
								select(d.id);
								navigation.navigate("Monitor");
							}}
							style={({ pressed }) => [styles.row, i === drones.length - 1 && { borderBottomWidth: 0 }, pressed && { opacity: 0.7 }]}
							accessibilityLabel={`Watch ${d.name}`}
						>
							<View style={[styles.icon, { backgroundColor: tones[droneTone(d)].bg }]}>
								<Ionicons name="airplane" size={18} color={tones[droneTone(d)].fg} />
							</View>
							<View style={{ flex: 1 }}>
								<Text style={[type.body, { fontWeight: "700" }]}>
									{d.name}
									{d.id === droneId ? <Text style={type.small}>  · selected</Text> : null}
								</Text>
								<Text style={type.small} numberOfLines={2}>
									{droneStatus(d)}
								</Text>
							</View>
							{d.scan ? <Badge label="Recording" tone="danger" dot /> : null}
							<Ionicons name="chevron-forward" size={16} color={colors.textSubtle} />
						</Pressable>
					))
				)}
			</Card>
		</Section>
	);
}

const styles = StyleSheet.create({
	row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
	icon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
});
