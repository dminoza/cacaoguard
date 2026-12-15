// src/screens/CacaoguardMobileAdminProfile/index.tsx
import React, { useContext, useState } from "react";

import { AuthContext } from "../../context/AuthContext";
import { api, isAdmin, ROLE_LABEL } from "../../services/api";
import ProfileCard from "../../components/ProfileCard";
import { Button, Card, Field, Header, KeyValue, notify, Screen, Section } from "../../ui";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, space, type } from "../../theme";

export default function CacaoguardMobileAdminProfile({ navigation }: any) {
	const { user, signOut } = useContext(AuthContext);
	const since = user?.created ? new Date(user.created * 1000).toLocaleDateString(undefined, { month: "long", year: "numeric" }) : "–";
	const lastIn = user?.last_login ? new Date(user.last_login * 1000).toLocaleString() : "–";
	const roleLabel = user ? ROLE_LABEL[user.role] : "–";
	const initials = (user?.username ?? "?").slice(0, 2).toUpperCase();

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

	const [pwBusy, setPwBusy] = useState(false);
	const handleUpdatePassword = async () => {
		if (!currentPw || !newPw || !confirmPw) {
			notify("Missing info", "Please fill in all password fields.");
			return;
		}
		if (newPw.length < 8) {
			notify("Too short", "The new password needs at least 8 characters.");
			return;
		}
		if (newPw !== confirmPw) {
			notify("Mismatch", "New password and confirmation do not match.");
			return;
		}
		setPwBusy(true);
		try {
			await api.changePassword(currentPw, newPw);
			notify("Updated", "Your password has been changed. Your other devices are signed out.");
			setCurrentPw("");
			setNewPw("");
			setConfirmPw("");
		} catch (e: any) {
			notify("Not changed", e?.message || "Could not change the password.");
		} finally {
			setPwBusy(false);
		}
	};

	const handleSignOut = () => signOut();

	return (
		<Screen tabs={false}>
			<Header onBack={() => navigation.goBack()} title="My profile" subtitle="Your CacaoGuard account" />

			<ProfileCard
				initials={initials}
				name={fullName || user?.username || "–"}
				email={email || `Signed in as ${user?.username ?? "–"}`}
				role={roleLabel}
				stats={[
					{ label: "Role", value: roleLabel },
					{ label: "Member since", value: since },
				]}
			/>

			{isAdmin(user) ? (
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
				<Card style={{ paddingVertical: 4, marginTop: space.md }} onPress={() => navigation.navigate("Drones")}>
					<View style={styles.linkRow}>
						<View style={styles.linkIcon}>
							<Ionicons name="airplane" size={18} color={colors.primary} />
						</View>
						<View style={{ flex: 1 }}>
							<Text style={[type.body, { fontWeight: "700" }]}>Manage drones</Text>
							<Text style={type.small}>Add a drone, change its Pi address or key, remove it</Text>
						</View>
						<Ionicons name="chevron-forward" size={18} color={colors.textSubtle} />
					</View>
				</Card>
			</Section>
			) : null}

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
					<Button title="Update password" variant="secondary" icon="shield-checkmark-outline" onPress={handleUpdatePassword} loading={pwBusy} />
				</Card>
			</Section>

			<Section title="Account details">
				<Card style={{ paddingVertical: 4 }}>
					<KeyValue label="Username" value={user?.username ?? "–"} />
					<KeyValue label="Role" value={roleLabel} />
					<KeyValue label="Member since" value={since} />
					<KeyValue label="Last sign-in" value={lastIn} last />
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
