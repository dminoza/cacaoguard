// src/screens/CacaoguardMobileFarmerProfile/index.tsx
import React, { useContext, useState } from "react";

import { AuthContext } from "../../context/AuthContext";
import { api, ROLE_LABEL } from "../../services/api";
import ProfileCard from "../../components/ProfileCard";
import { Button, Card, Field, Header, KeyValue, notify, Screen, Section, ToggleRow } from "../../ui";
import { space } from "../../theme";

export default function CacaoguardMobileFarmerProfile({ navigation }: any) {
	const { user, signOut } = useContext(AuthContext);
	const since = user?.created ? new Date(user.created * 1000).toLocaleDateString(undefined, { month: "long", year: "numeric" }) : "–";
	const lastIn = user?.last_login ? new Date(user.last_login * 1000).toLocaleString() : "–";
	const roleLabel = user ? ROLE_LABEL[user.role] : "–";
	const initials = (user?.username ?? "?").slice(0, 2).toUpperCase();

	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [location, setLocation] = useState("");
	const [currentPw, setCurrentPw] = useState("");
	const [newPw, setNewPw] = useState("");
	const [confirmPw, setConfirmPw] = useState("");

	const [emailAlerts, setEmailAlerts] = useState(true);
	const [pushAlerts, setPushAlerts] = useState(true);
	const [criticalOnly, setCriticalOnly] = useState(false);
	const [weeklySummary, setWeeklySummary] = useState(true);

	const handleSaveChanges = () => {
		if (!fullName || !email) {
			notify("Missing info", "Please fill in at least your name and email.");
			return;
		}
		notify("Saved", "Your profile has been updated.");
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

	return (
		<Screen tabs={false}>
			<Header onBack={() => navigation.goBack()} title="My profile" subtitle="Manage your credentials and notification settings" />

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

			<Section title="Personal information">
				<Card>
					<Field label="Full name" icon="person-outline" placeholder="Juan Dela Cruz" value={fullName} onChangeText={setFullName} />
					<Field
						label="Email address"
						icon="mail-outline"
						placeholder="farmer@cacaoguard.ph"
						value={email}
						onChangeText={setEmail}
						keyboardType="email-address"
						autoCapitalize="none"
					/>
					<Field label="Phone number" icon="call-outline" placeholder="+63 912 345 6789" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
					<Field label="Location" icon="location-outline" placeholder="Initao, Misamis Oriental" value={location} onChangeText={setLocation} />
					<Button title="Save changes" icon="checkmark" onPress={handleSaveChanges} />
				</Card>
			</Section>

			<Section title="Notification rules">
				<Card style={{ paddingVertical: 4 }}>
					<ToggleRow icon="mail-outline" title="Email alerts" description="Receive PDF diagnostic logs" value={emailAlerts} onChange={setEmailAlerts} />
					<ToggleRow icon="notifications-outline" title="Push notifications" description="Instant pathogen alarms" value={pushAlerts} onChange={setPushAlerts} />
					<ToggleRow icon="alert-circle-outline" title="Critical alerts only" description="Skip mild or warning logs" value={criticalOnly} onChange={setCriticalOnly} />
					<ToggleRow icon="calendar-outline" title="Weekly summary report" description="Drone overview and logs" value={weeklySummary} onChange={setWeeklySummary} last />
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
				<Button title="Sign out" variant="danger" icon="log-out-outline" onPress={() => signOut()} style={{ marginTop: space.lg }} />
			</Section>
		</Screen>
	);
}
