import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, Field, Header, notify, ProgressBar, Row, Screen, Section, SelectField } from "../../ui";
import { colors, space, type } from "../../theme";
import HeaderActions from "../../components/HeaderActions";

export default function CacaoguardMobileFarms({ navigation }: any) {
	const [farmName, setFarmName] = useState("");
	const [ownerName, setOwnerName] = useState("");
	const [areaSize, setAreaSize] = useState("");

	const openFarm = () => navigation.navigate("FarmDetail");

	const saveFarm = () => {
		if (!farmName.trim()) {
			notify("Missing info", "Please enter a farm name.");
			return;
		}
		notify("Farm saved", `${farmName} was added to the Misamis Oriental grid.`);
	};

	return (
		<Screen>
			<Header title="Farm" subtitle="1 target cacao diagnostic property" right={<HeaderActions />} />

			<Card style={{ marginTop: space.lg }} onPress={openFarm}>
				<View style={styles.head}>
					<View style={styles.farmIcon}>
						<Ionicons name="leaf" size={22} color={colors.primary} />
					</View>
					<View style={{ flex: 1 }}>
						<Text style={type.subtitle}>Initao Cacao Farm</Text>
						<Text style={type.small}>Owner: Juan Dela Cruz</Text>
					</View>
					<Badge label="Low risk" tone="success" dot />
				</View>

				<Row gap={16} style={{ marginTop: space.lg }}>
					<View style={styles.meta}>
						<Ionicons name="resize-outline" size={14} color={colors.textMuted} />
						<Text style={type.small}>12.4 ha monitored</Text>
					</View>
					<View style={styles.meta}>
						<Ionicons name="navigate-outline" size={14} color={colors.textMuted} />
						<Text style={type.small}>7 waypoints</Text>
					</View>
				</Row>

				<View style={{ marginTop: space.lg }}>
					<View style={styles.barHead}>
						<Text style={type.label}>Crop health score</Text>
						<Text style={[type.label, { color: colors.success }]}>82%</Text>
					</View>
					<ProgressBar value={82} />
				</View>

				<View style={styles.open}>
					<Text style={styles.openText}>View farm details</Text>
					<Ionicons name="arrow-forward" size={16} color={colors.primaryLight} />
				</View>
			</Card>

			<Section title="Target farm details">
				<Card>
					<View style={styles.formHead}>
						<Ionicons name="add-circle" size={18} color={colors.accent} />
						<Text style={[type.small, { flex: 1 }]}>Add farm waypoints to Misamis Oriental's integrated grid</Text>
					</View>
					<Field label="Farm name" icon="leaf-outline" placeholder="Initao Cacao Farm" value={farmName} onChangeText={setFarmName} />
					<Field label="Owner name" icon="person-outline" placeholder="Juan Dela Cruz" value={ownerName} onChangeText={setOwnerName} />
					<Row>
						<View style={{ flex: 1 }}>
							<SelectField label="Location" value="Initao" icon="location-outline" />
						</View>
						<View style={{ flex: 1 }}>
							<Field label="Area (ha)" placeholder="12.4" value={areaSize} onChangeText={setAreaSize} keyboardType="decimal-pad" />
						</View>
					</Row>
					<Row>
						<Button title="View farm" icon="eye-outline" variant="outline" onPress={openFarm} style={{ flex: 1 }} />
						<Button title="Save" icon="checkmark" onPress={saveFarm} style={{ flex: 1 }} />
					</Row>
				</Card>
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	head: { flexDirection: "row", alignItems: "center", gap: 12 },
	farmIcon: {
		width: 46,
		height: 46,
		borderRadius: 14,
		backgroundColor: colors.primarySoft,
		alignItems: "center",
		justifyContent: "center",
	},
	meta: { flexDirection: "row", alignItems: "center", gap: 5 },
	barHead: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
	open: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "flex-end",
		gap: 6,
		marginTop: space.lg,
		paddingTop: space.md,
		borderTopWidth: 1,
		borderTopColor: colors.border,
	},
	openText: { color: colors.primaryLight, fontSize: 13, fontWeight: "700" },
	formHead: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
		backgroundColor: colors.accentSoft,
		borderRadius: 12,
		padding: 12,
		marginBottom: space.lg,
	},
});
