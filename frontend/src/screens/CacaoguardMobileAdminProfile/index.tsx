// src/screens/CacaoguardMobileAdminProfile/index.tsx
import React, { useContext, useState } from "react";

import { AuthContext } from "../../context/AuthContext";
import ProfileCard from "../../components/ProfileCard";
import { Button, Card, Field, Header, KeyValue, notify, Screen, Section } from "../../ui";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, space, type } from "../../theme";

export default function CacaoguardMobileAdminProfile({ navigation }: any) {
	const { setUserRole } = useContext(AuthContext);

	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [currentPw, setCurrentPw] = useState("");
	const [newPw, setNewPw] = useState("");
	const [confirmPw, setConfirmPw] = useState("");

	const handleSave = () => {
		if (!fullName || !email) {
			notify("Missing info", "Please enter at least your name and email.");
			return;
		}
		notify("Saved", "Your admin profile has been updated.");
	};

	const handleUpdatePassword = () => {
		if (!currentPw || !newPw || !confirmPw) {
			notify("Missing info", "Please fill in all password fields.");
			return;
		}
		if (newPw !== confirmPw) {
			notify("Mismatch", "New password and confirmation do not match.");
			return;
		}
		notify("Updated", "Your password has been changed.");
		setCurrentPw("");
		setNewPw("");
		setConfirmPw("");
	};

	// Direct sign-out (works on web & native)
	const handleSignOut = () => setUserRole(null);

	return (
		<Screen tabs={false}>
			<Header onBack={() => navigation.goBack()} title="Admin profile" subtitle="Manage your administrator credentials and preferences" />

			<ProfileCard
				initials="AD"
				name={fullName || "Administrator"}
				email={email || "admin@cacaoguard.ph"}
				role="Administrator"
				stats={[
					{ label: "Managed farms", value: "12" },
					{ label: "Member since", value: "Jan 2026" },
				]}
			/>

			<Section title="Administration">
				<Card style={{ paddingVertical: 4 }} onPress={() => navigation.navigate("Users")}>
					<View style={styles.linkRow}>
						<View style={styles.linkIcon}>
							<Ionicons name="people" size={18} color={colors.primary} />
						</View>
						<View style={{ flex: 1 }}>
							<Text style={[type.body, { fontWeight: "700" }]}>Manage users</Text>
							<Text style={type.small}>Add, edit and remove accounts</Text>
						</View>
						<Ionicons name="chevron-forward" size={18} color={colors.textSubtle} />
					</View>
				</Card>
			</Section>

			<Section title="Personal information">
				<Card>
					<Field label="Full name" icon="person-outline" placeholder="Admin Name" value={fullName} onChangeText={setFullName} />
					<Field
						label="Email address"
						icon="mail-outline"
						placeholder="admin@cacaoguard.ph"
						value={email}
						onChangeText={setEmail}
						keyboardType="email-address"
						autoCapitalize="none"
					/>
					<Field label="Phone number" icon="call-outline" placeholder="+63 912 345 6789" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
					<Button title="Save changes" icon="checkmark" onPress={handleSave} />
				</Card>
			</Section>

			<Section title="Change password">
				<Card>
					<Field label="Current password" icon="lock-closed-outline" placeholder="••••••••" value={currentPw} onChangeText={setCurrentPw} secureTextEntry />
					<Field label="New password" icon="key-outline" placeholder="••••••••" value={newPw} onChangeText={setNewPw} secureTextEntry />
					<Field label="Confirm password" icon="key-outline" placeholder="••••••••" value={confirmPw} onChangeText={setConfirmPw} secureTextEntry />
					<Button title="Update password" variant="secondary" icon="shield-checkmark-outline" onPress={handleUpdatePassword} />
				</Card>
			</Section>

			<Section title="Account details">
				<Card style={{ paddingVertical: 4 }}>
					<KeyValue label="Role" value="Administrator" />
					<KeyValue label="Member since" value="January 2026" />
					<KeyValue label="Managed farms" value="12 active" last />
				</Card>
				<Button title="Sign out" variant="danger" icon="log-out-outline" onPress={handleSignOut} style={{ marginTop: space.lg }} />
			</Section>
		</Screen>
	);
}

const styles = StyleSheet.create({
	linkRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 },
	linkIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
});
