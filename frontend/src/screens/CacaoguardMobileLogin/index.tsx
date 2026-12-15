// src/screens/CacaoguardMobileLogin/index.tsx
import React, { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { AuthContext } from "../../context/AuthContext";
import AuthHero from "../../components/AuthHero";
import { Button, Card, Field, notify, Screen } from "../../ui";
import { colors, space, type } from "../../theme";

const DEMO = [
	{ role: "Admin", email: "admin@cacaoguard.ph", icon: "shield-checkmark" as const },
	{ role: "Farmer", email: "farmer@cacaoguard.ph", icon: "leaf" as const },
];

export default function CacaoguardMobileLogin() {
	const navigation = useNavigation<any>();
	const { setUserRole } = useContext(AuthContext);

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);

	const handleLogin = () => {
		const cleaned = email.toLowerCase().trim();
		if (cleaned === "admin@cacaoguard.ph") {
			setUserRole("admin");
		} else if (cleaned === "farmer@cacaoguard.ph") {
			setUserRole("farmer");
		} else {
			notify("Login failed", "Invalid credentials. Try admin@cacaoguard.ph or farmer@cacaoguard.ph");
		}
	};

	return (
		<Screen tabs={false}>
			<AuthHero />

			<Card style={styles.form}>
				<Text style={type.title}>Welcome back</Text>
				<Text style={[type.small, { fontSize: 14, marginTop: 4, marginBottom: space.xl }]}>
					Sign in to monitor Initao Cacao Farm.
				</Text>

				<Field
					label="Email address"
					icon="mail-outline"
					placeholder="farmer@cacaoguard.ph"
					value={email}
					onChangeText={setEmail}
					autoCapitalize="none"
					autoComplete="email"
					keyboardType="email-address"
					returnKeyType="next"
				/>

				<View style={styles.pwLabelRow}>
					<Text style={styles.label}>Password</Text>
					<Pressable onPress={() => navigation.navigate("ForgotPassword")} hitSlop={8}>
						<Text style={styles.link}>Forgot password?</Text>
					</Pressable>
				</View>
				<Field
					icon="lock-closed-outline"
					placeholder="Enter your password"
					value={password}
					onChangeText={setPassword}
					secureTextEntry={!showPassword}
					autoCapitalize="none"
					returnKeyType="go"
					onSubmitEditing={handleLogin}
					right={
						<Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8} accessibilityLabel="Show password">
							<Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={18} color={colors.textSubtle} />
						</Pressable>
					}
				/>

				<Button title="Sign in to dashboard" icon="log-in-outline" onPress={handleLogin} />

				<Pressable onPress={() => navigation.navigate("Signup")} style={styles.switch}>
					<Text style={type.small}>
						Don't have an account? <Text style={styles.link}>Sign up</Text>
					</Text>
				</Pressable>
			</Card>

			<View style={styles.demo}>
				<View style={styles.demoHead}>
					<Ionicons name="information-circle" size={16} color={colors.accent} />
					<Text style={[type.overline, { color: colors.accent }]}>Demo credentials · tap to fill</Text>
				</View>
				{DEMO.map((d) => (
					<Pressable key={d.role} onPress={() => setEmail(d.email)} style={({ pressed }) => [styles.demoRow, pressed && { opacity: 0.7 }]}>
						<Ionicons name={d.icon} size={16} color={colors.primary} />
						<Text style={[type.body, { fontWeight: "700", width: 56 }]}>{d.role}</Text>
						<Text style={[type.body, { color: colors.textMuted, flex: 1 }]}>{d.email}</Text>
						<Ionicons name="arrow-forward" size={14} color={colors.textSubtle} />
					</Pressable>
				))}
			</View>
		</Screen>
	);
}

const styles = StyleSheet.create({
	form: { marginTop: -24, marginHorizontal: 4, padding: space.xl },
	pwLabelRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
	label: { ...type.label, color: colors.text },
	link: { color: colors.primaryLight, fontSize: 13, fontWeight: "700" },
	switch: { alignItems: "center", marginTop: space.lg },
	demo: {
		marginTop: space.xl,
		backgroundColor: colors.accentSoft,
		borderRadius: 18,
		padding: space.lg,
		gap: 4,
	},
	demoHead: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
	demoRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 10,
		backgroundColor: "rgba(255,255,255,0.7)",
		borderRadius: 12,
		paddingHorizontal: 12,
		paddingVertical: 10,
		marginTop: 4,
	},
});
