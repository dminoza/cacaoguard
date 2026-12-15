import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Button, Card, Field, Header, notify, Screen, Section, Segmented, ToggleRow } from "../../ui";
import { colors, space, type } from "../../theme";

type Sensitivity = "Low" | "Medium" | "High";

// Discrete slider: tap a step to set the threshold.
function StepSlider({ label, value, steps, onChange }: { label: string; value: number; steps: number[]; onChange: (v: number) => void }) {
	return (
		<View style={{ marginBottom: space.lg }}>
			<View style={styles.sliderHead}>
				<Text style={[type.body, { fontWeight: "600" }]}>{label}</Text>
				<View style={styles.valuePill}>
					<Text style={styles.valueText}>{value}%</Text>
				</View>
			</View>
			<View style={styles.track}>
				{steps.map((s) => (
					<Pressable key={s} onPress={() => onChange(s)} style={[styles.step, s <= value && { backgroundColor: colors.primaryLight }]} hitSlop={{ top: 10, bottom: 10 }} />
				))}
			</View>
			<View style={styles.sliderScale}>
				<Text style={type.small}>{steps[0]}%</Text>
				<Text style={type.small}>{steps[steps.length - 1]}%</Text>
			</View>
		</View>
	);
}

export default function CacaoguardMobileSettings() {
	const [areaLimit, setAreaLimit] = useState(30);
	const [confidence, setConfidence] = useState(75);
	const [autoScan, setAutoScan] = useState(true);
	const [scanInterval, setScanInterval] = useState("");
	const [sensitivity, setSensitivity] = useState<Sensitivity>("Medium");
	const [emailOn, setEmailOn] = useState(true);
	const [pushOn, setPushOn] = useState(true);
	const [criticalOnly, setCriticalOnly] = useState(false);

	return (
		<Screen>
			<Header
				title="Settings"
				subtitle="UAV diagnostics parameters"
				right={<Button title="Save all" icon="save-outline" size="sm" onPress={() => notify("Saved", "Settings have been saved.")} />}
			/>

			<Section title="Disease thresholds">
				<Card>
					<Text style={[type.small, { marginBottom: space.lg }]}>Control parameters for warning signals</Text>
					<StepSlider label="Affected area limit" value={areaLimit} onChange={setAreaLimit} steps={[10, 20, 30, 40, 50, 60, 70, 80, 90]} />
					<StepSlider label="AI confidence level" value={confidence} onChange={setConfidence} steps={[50, 55, 60, 65, 70, 75, 80, 85, 90, 95]} />
				</Card>
			</Section>

			<Section title="UAV scan settings">
				<Card>
					<ToggleRow
						icon="timer-outline"
						title="Auto-scan routine"
						description="Triggers scans automatically at set intervals"
						value={autoScan}
						onChange={setAutoScan}
						last
					/>
					{autoScan ? (
						<View style={{ marginTop: space.md }}>
							<Field label="Default interval (minutes)" icon="time-outline" placeholder="30" value={scanInterval} onChangeText={setScanInterval} keyboardType="number-pad" />
						</View>
					) : null}
				</Card>
			</Section>

			<Section title="Alert configuration">
				<Card>
					<Text style={[type.label, { color: colors.text, marginBottom: 8 }]}>Sensitivity level</Text>
					<Segmented
						options={[
							{ key: "Low", label: "Low" },
							{ key: "Medium", label: "Medium (standard)" },
							{ key: "High", label: "High" },
						]}
						value={sensitivity}
						onChange={setSensitivity}
						style={{ marginBottom: space.sm }}
					/>
					<ToggleRow icon="mail-outline" title="Email notifications" value={emailOn} onChange={setEmailOn} />
					<ToggleRow icon="notifications-outline" title="Push notifications" value={pushOn} onChange={setPushOn} />
					<ToggleRow icon="alert-circle-outline" title="Critical alerts only" value={criticalOnly} onChange={setCriticalOnly} last />
				</Card>
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	sliderHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
	valuePill: { backgroundColor: colors.primarySoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
	valueText: { color: colors.primary, fontSize: 13, fontWeight: "800" },
	track: { flexDirection: "row", gap: 4 },
	step: { flex: 1, height: 10, borderRadius: 5, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
	sliderScale: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
});
