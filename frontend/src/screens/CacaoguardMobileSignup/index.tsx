// src/screens/CacaoguardMobileSignup/index.tsx
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import AuthHero from "../../components/AuthHero";
import { Button, Card, Field, IconButton, notify, Screen } from "../../ui";
import { colors, radius, space, type } from "../../theme";

type Role = "farmer" | "admin";
const ROLES: { key: Role; label: string; description: string; icon: keyof typeof Ionicons.glyphMap }[] = [
	{ key: "farmer", label: "Farmer / Owner", description: "Monitor my farm", icon: "leaf" },
	{ key: "admin", label: "System Admin", description: "Manage farms & users", icon: "shield-checkmark" },
];

export default function CacaoguardMobileSignup() {
	const navigation = useNavigation<any>();

	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [role, setRole] = useState<Role>("farmer");
	const [farmName, setFarmName] = useState("");

	const handleCreateAccount = () => {
		if (!fullName.trim() || !email.trim() || !password.trim()) {
			notify("Missing info", "Please fill in all required fields.");
			return;
		}
		if (password.length < 6) {
			notify("Weak password", "Password must be at least 6 characters.");
			return;
		}
		if (role === "farmer" && !farmName.trim()) {
			notify("Missing info", "Please enter your farm name.");
			return;
		}
		notify("Account created", `Welcome, ${fullName}! You can now sign in with ${email}.`);
		// In a real app you'd send this to a backend, then navigate to Login:
		// navigation.navigate("Login");
	};

	const goToLogin = () => {
		if (navigation.canGoBack()) navigation.goBack();
		else navigation.navigate("Login");
	};

	return (
		<Screen tabs={false}>
			<View style={{ marginTop: space.md }}>
				<IconButton icon="chevron-back" onPress={goToLogin} label="Back to sign in" />
			</View>
			<AuthHero compact />

			<Card style={styles.form}>
				<Text style={type.title}>Create account</Text>
				<Text style={[type.small, { fontSize: 14, marginTop: 4, marginBottom: space.xl }]}>
					Register Initao Cacao Farm to start AI sweeps.
				</Text>

				<Text style={styles.label}>Account role</Text>
				<View style={styles.roles}>
					{ROLES.map((r) => {
						const active = role === r.key;
						return (
							<Pressable key={r.key} onPress={() => setRole(r.key)} style={[styles.role, active && styles.roleActive]}>
								<View style={[styles.roleIcon, active && { backgroundColor: colors.primary }]}>
									<Ionicons name={r.icon} size={16} color={active ? "#fff" : colors.primary} />
								</View>
								<Text style={[type.body, { fontWeight: "700" }]}>{r.label}</Text>
								<Text style={type.small}>{r.description}</Text>
								{active ? <Ionicons name="checkmark-circle" size={18} color={colors.primary} style={styles.roleCheck} /> : null}
							</Pressable>
						);
					})}
				</View>

				<Field label="Full name" icon="person-outline" placeholder="Juan Dela Cruz" value={fullName} onChangeText={setFullName} />
				<Field
					label="Email address"
					icon="mail-outline"
					placeholder="juan@cacaoguard.com"
					value={email}
					onChangeText={setEmail}
					autoCapitalize="none"
					keyboardType="email-address"
				/>
				<Field
					label="Password"
					icon="lock-closed-outline"
					placeholder="At least 6 characters"
					value={password}
					onChangeText={setPassword}
					secureTextEntry
					autoCapitalize="none"
				/>
				{role === "farmer" ? (
					<Field label="Farm name" icon="leaf-outline" placeholder="Initao Cacao Farm" value={farmName} onChangeText={setFarmName} />
				) : null}

				<Button title="Create account" icon="person-add-outline" onPress={handleCreateAccount} style={{ marginTop: 4 }} />

				<Pressable onPress={goToLogin} style={styles.switch}>
					<Text style={type.small}>
						Already have an account? <Text style={styles.link}>Sign in</Text>
					</Text>
				</Pressable>
			</Card>
		</Screen>
	);
}

const styles = StyleSheet.create({
	form: { marginTop: space.lg, padding: space.xl },
	label: { ...type.label, color: colors.text, marginBottom: 8 },
	roles: { flexDirection: "row", gap: 10, marginBottom: space.lg },
	role: {
		flex: 1,
		gap: 2,
		padding: 12,
		borderRadius: radius.md,
		borderWidth: 1.5,
		borderColor: colors.border,
		backgroundColor: colors.surfaceAlt,
	},
	roleActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
	roleIcon: {
		width: 30,
		height: 30,
		borderRadius: 9,
		backgroundColor: colors.surface,
		alignItems: "center",
		justifyContent: "center",
		marginBottom: 6,
	},
	roleCheck: { position: "absolute", top: 10, right: 10 },
	link: { color: colors.primaryLight, fontSize: 13, fontWeight: "700" },
	switch: { alignItems: "center", marginTop: space.lg },
});
