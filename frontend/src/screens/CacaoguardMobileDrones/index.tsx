// src/screens/CacaoguardMobileDrones/index.tsx
// Drones (admins): add a drone (a Raspberry Pi running mission control), change its address or key, remove it.
// Same list as the web app's Drones dialog.
import React, { useState } from "react";
import { Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { droneStatus, droneTone, useDrones } from "../../context/DroneContext";
import { api, Drone } from "../../services/api";
import { Badge, Button, Card, confirm, Field, Header, Screen, Section } from "../../ui";
import { colors, radius, space, tones, type } from "../../theme";

type Msg = { ok: boolean; text: string } | null;

function Note({ msg }: { msg: Msg }) {
	if (!msg) return null;
	return (
		<View style={[styles.note, { backgroundColor: msg.ok ? colors.successSoft : colors.dangerSoft }]}>
			<Ionicons name={msg.ok ? "checkmark-circle" : "alert-circle"} size={16} color={msg.ok ? colors.success : colors.danger} />
			<Text style={[type.small, { color: colors.text, flex: 1 }]}>{msg.text}</Text>
		</View>
	);
}

export default function CacaoguardMobileDrones({ navigation }: any) {
	const { drones, reload } = useDrones();
	const [editing, setEditing] = useState<Drone | null>(null);
	const [name, setName] = useState("");
	const [url, setUrl] = useState("");
	const [key, setKey] = useState("");
	const [busy, setBusy] = useState(false);
	const [msg, setMsg] = useState<Msg>(null);
	const [refreshing, setRefreshing] = useState(false);

	const resetForm = () => {
		setEditing(null);
		setName("");
		setUrl("");
		setKey("");
	};

	const edit = (d: Drone) => {
		setEditing(d);
		setName(d.name);
		setUrl(d.pi_url);
		setKey("");
		setMsg(null);
	};

	const save = async () => {
		if (!name.trim()) return setMsg({ ok: false, text: "Give the drone a name." });
		if (!url.trim()) return setMsg({ ok: false, text: "Give the Pi's address, e.g. http://192.168.1.51:8080" });
		setBusy(true);
		setMsg(null);
		try {
			if (editing) {
				const d = await api.updateDrone(editing.id, { name: name.trim(), pi_url: url.trim(), ...(key.trim() ? { pi_key: key.trim() } : {}) });
				setMsg({ ok: true, text: `Saved ${d.name}; it reconnects with the new settings.` });
			} else {
				const d = await api.addDrone({ name: name.trim(), pi_url: url.trim(), pi_key: key.trim() });
				setMsg({ ok: true, text: `Added ${d.name}. Pick it on Monitoring to watch and fly it.` });
			}
			resetForm();
			await reload();
		} catch (e: any) {
			setMsg({ ok: false, text: e.message });
		} finally {
			setBusy(false);
		}
	};

	const remove = (d: Drone) =>
		confirm("Remove this drone?", `${d.name}'s running scan stops. Its past scans stay in Reports.`, "Remove", async () => {
			try {
				await api.removeDrone(d.id);
				setMsg({ ok: true, text: `Removed ${d.name}.` });
				if (editing?.id === d.id) resetForm();
			} catch (e: any) {
				setMsg({ ok: false, text: e.message });
			}
			reload();
		});

	return (
		<Screen
			tabs={false}
			refreshControl={
				<RefreshControl
					refreshing={refreshing}
					onRefresh={async () => {
						setRefreshing(true);
						await reload();
						setRefreshing(false);
					}}
					tintColor={colors.primary}
				/>
			}
		>
			<Header onBack={() => navigation.goBack()} title="Drones" subtitle={`${drones.length} drone${drones.length === 1 ? "" : "s"} · same list on the web app`} />

			<Section title={editing ? `Edit ${editing.name}` : "Add a drone"}>
				<Card style={editing ? { borderColor: colors.primaryLight, borderWidth: 1.5 } : undefined}>
					<Text style={[type.small, { marginBottom: space.lg }]}>
						Each drone is a Raspberry Pi running mission control. Put the Pi on the same Wi-Fi as the laptop, then add it with its address and
						access key (on the Pi: pi/mission_control/access_key).
					</Text>
					<Field label="Name" icon="airplane-outline" placeholder="e.g. Drone 2" value={name} onChangeText={setName} maxLength={40} />
					<Field
						label="Pi address"
						icon="wifi-outline"
						placeholder="http://192.168.1.51:8080"
						value={url}
						onChangeText={setUrl}
						autoCapitalize="none"
						autoCorrect={false}
						keyboardType="url"
					/>
					<Field
						label="Access key"
						icon="key-outline"
						placeholder={editing?.has_key ? "Leave blank to keep the current key" : "From the Pi's access_key file"}
						value={key}
						onChangeText={setKey}
						secureTextEntry
						autoCapitalize="none"
						autoCorrect={false}
					/>
					<Note msg={msg} />
					<View style={{ flexDirection: "row", gap: space.sm }}>
						{editing ? <Button title="Cancel" variant="outline" onPress={resetForm} style={{ flex: 1 }} /> : null}
						<Button title={editing ? "Save" : "Add drone"} icon={editing ? "checkmark" : "add"} onPress={save} loading={busy} style={{ flex: 1 }} />
					</View>
				</Card>
			</Section>

			<Section title="Drones">
				{drones.map((d) => (
					<Card key={d.id} style={{ marginBottom: space.md }}>
						<View style={styles.head}>
							<View style={[styles.icon, { backgroundColor: tones[droneTone(d)].bg }]}>
								<Ionicons name="airplane" size={18} color={tones[droneTone(d)].fg} />
							</View>
							<View style={{ flex: 1 }}>
								<Text style={type.subtitle}>{d.name}</Text>
								<Text style={type.small}>
									{d.pi_url || "–"}
									{d.source !== "pi" ? " · test video" : ""}
								</Text>
							</View>
							{d.has_key ? null : <Badge label="No key" tone="danger" />}
						</View>
						<Text style={[type.small, { marginTop: space.sm }]}>{droneStatus(d)}</Text>
						{d.error ? <Text style={[type.small, { color: colors.textSubtle, marginTop: 2 }]} numberOfLines={2}>{d.error}</Text> : null}
						<View style={styles.actions}>
							<Pressable onPress={() => edit(d)} style={styles.action} accessibilityLabel={`Edit ${d.name}`}>
								<Ionicons name="create-outline" size={16} color={colors.primary} />
								<Text style={styles.actionText}>Edit</Text>
							</Pressable>
							<Pressable onPress={() => remove(d)} style={[styles.action, { backgroundColor: colors.dangerSoft }]} accessibilityLabel={`Remove ${d.name}`}>
								<Ionicons name="trash-outline" size={16} color={colors.danger} />
								<Text style={[styles.actionText, { color: colors.danger }]}>Remove</Text>
							</Pressable>
						</View>
					</Card>
				))}
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	note: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: radius.sm, padding: 10, marginBottom: space.md },
	head: { flexDirection: "row", alignItems: "center", gap: space.md },
	icon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
	actions: { flexDirection: "row", gap: space.sm, marginTop: space.md },
	action: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		paddingVertical: 9,
		borderRadius: 10,
		backgroundColor: colors.primarySoft,
	},
	actionText: { fontSize: 13, fontWeight: "700", color: colors.primary },
});
