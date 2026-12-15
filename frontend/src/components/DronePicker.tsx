import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { droneTone, useDrones } from "../context/DroneContext";
import { colors, tones } from "../theme";

// Chips to pick which drone Monitoring shows (live video, mission, new scans). Hidden with only one drone.
export default function DronePicker() {
	const { drones, droneId, select } = useDrones();
	if (drones.length < 2) return null;
	return (
		<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row} style={{ marginTop: 12 }}>
			{drones.map((d) => {
				const on = d.id === droneId;
				return (
					<Pressable
						key={d.id}
						onPress={() => select(d.id)}
						style={[styles.chip, on && styles.chipOn]}
						accessibilityRole="button"
						accessibilityState={{ selected: on }}
						accessibilityLabel={`Show ${d.name}`}
					>
						<View style={[styles.dot, { backgroundColor: tones[droneTone(d)].fg }]} />
						<Text style={[styles.text, on && { color: "#fff" }]}>{d.name}</Text>
						{d.scan ? <Text style={[styles.rec, on && { color: "#fff" }]}>REC</Text> : null}
					</Pressable>
				);
			})}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	row: { gap: 8, paddingRight: 8 },
	chip: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		paddingHorizontal: 14,
		paddingVertical: 9,
		borderRadius: 999,
		backgroundColor: colors.surface,
		borderWidth: 1,
		borderColor: colors.border,
	},
	chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
	dot: { width: 8, height: 8, borderRadius: 4 },
	text: { fontSize: 13, fontWeight: "700", color: colors.text },
	rec: { fontSize: 10, fontWeight: "800", color: colors.danger },
});
