// src/screens/CacaoguardMobileLogin/index.tsx
// Sign in with a CacaoGuard account (the same accounts as the web app). Accounts are made by an admin.
import React, { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AuthContext } from "../../context/AuthContext";
import AuthHero from "../../components/AuthHero";
import { BACKEND_URL } from "../../config";
import { Button, Card, Field, Screen } from "../../ui";
import { colors, space, type } from "../../theme";

export default function CacaoguardMobileLogin() {
	const { signIn, authNote } = useContext(AuthContext);

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [help, setHelp] = useState(false);

	const handleLogin = async () => {
		if (!username.trim() || !password) {
			setError("Enter your username and password.");
			return;
		}
		setBusy(true);
		setError(null);
		try {
			await signIn(username, password);
		} catch (e: any) {
			setError(e?.message || "Sign-in failed");
			setPassword("");
		} finally {
			setBusy(false);
		}
	};

	const note = error ?? authNote;

	return (
		<Screen tabs={false}>
			<AuthHero />

			<Card style={styles.form}>
				<Text style={type.title}>Welcome back</Text>
				<Text style={[type.small, { fontSize: 14, marginTop: 4, marginBottom: space.xl }]}>
					Sign in to monitor Initao Cacao Farm.
				</Text>

				<Field
					label="Username"
					icon="person-outline"
					placeholder="Your username"
					value={username}
					onChangeText={setUsername}
					autoCapitalize="none"
					autoCorrect={false}
					autoComplete="username"
					returnKeyType="next"
				/>

				<Field
					label="Password"
					icon="lock-closed-outline"
					placeholder="Enter your password"
					value={password}
					onChangeText={setPassword}
					secureTextEntry={!showPassword}
					autoCapitalize="none"
					autoCorrect={false}
					autoComplete="current-password"
					returnKeyType="go"
					onSubmitEditing={handleLogin}
					right={
						<Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8} accessibilityLabel="Show password">
							<Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={18} color={colors.textSubtle} />
						</Pressable>
					}
				/>

				{note ? (
					<View style={[styles.note, { backgroundColor: error ? colors.dangerSoft : colors.warningSoft }]} accessibilityRole="alert">
						<Ionicons name="alert-circle" size={16} color={error ? colors.danger : colors.warning} />
						<Text style={[type.small, { color: colors.text, flex: 1 }]}>{note}</Text>
					</View>
				) : null}

				<Button title="Sign in" icon="log-in-outline" onPress={handleLogin} loading={busy} />

				<Pressable onPress={() => setHelp((v) => !v)} style={styles.switch}>
					<Text style={styles.link}>No account, or forgot your password?</Text>
				</Pressable>
				{help ? (
					<Text style={[type.small, { textAlign: "center", marginTop: space.sm }]}>
						Ask your CacaoGuard admin. They create accounts and reset passwords from Users, on this app or on the web app.
					</Text>
				) : null}
			</Card>

			<Text style={[type.small, { textAlign: "center", marginTop: space.lg, color: colors.textSubtle }]}>Server: {BACKEND_URL}</Text>
		</Screen>
	);
}

const styles = StyleSheet.create({
	form: { marginTop: -24, marginHorizontal: 4, padding: space.xl },
	link: { color: colors.primaryLight, fontSize: 13, fontWeight: "700" },
	switch: { alignItems: "center", marginTop: space.lg },
	note: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 12, padding: 10, marginBottom: space.md },
});
