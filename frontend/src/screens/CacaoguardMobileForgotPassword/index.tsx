// src/screens/CacaoguardMobileForgotPassword/index.tsx
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { Button, Card, Field, IconButton, notify, Screen } from "../../ui";
import { colors, space, type } from "../../theme";

export default function CacaoguardMobileForgotPassword() {
	const navigation = useNavigation<any>();
	const [email, setEmail] = useState("");

	const handleSendReset = () => {
		if (!email.trim()) {
			notify("Missing email", "Please enter your registered email.");
			return;
		}
		notify("Reset link sent", `A reset link was sent to ${email}.`);
	};

	// If we can go back in the stack, use it; otherwise navigate to Login.
	const goBackToLogin = () => {
		if (navigation.canGoBack()) navigation.goBack();
		else navigation.navigate("Login");
	};

	return (
		<Screen tabs={false}>
			<View style={styles.top}>
				<IconButton icon="chevron-back" onPress={goBackToLogin} label="Back to sign in" />
				<View style={styles.brand}>
					<Ionicons name="leaf" size={16} color={colors.primary} />
					<Text style={[type.subtitle, { color: colors.primary }]}>CacaoGuard</Text>
				</View>
			</View>

			<Card style={styles.card}>
				<View style={styles.iconWrap}>
					<Ionicons name="key" size={28} color={colors.primary} />
				</View>
				<Text style={[type.title, { textAlign: "center", fontSize: 22 }]}>Reset password</Text>
				<Text style={[type.small, styles.lead]}>
					Enter the email on your account and we'll send you a secure link to set a new password.
				</Text>

				<Field
					label="Registered email"
					icon="mail-outline"
					placeholder="juan@cacaoguard.com"
					value={email}
					onChangeText={setEmail}
					autoCapitalize="none"
					keyboardType="email-address"
					onSubmitEditing={handleSendReset}
				/>

				<Button title="Send reset link" icon="paper-plane-outline" onPress={handleSendReset} />

				<View style={styles.note}>
					<Ionicons name="time-outline" size={14} color={colors.textMuted} />
					<Text style={type.small}>Encrypted links expire in 15 minutes.</Text>
				</View>
			</Card>

			<Pressable onPress={goBackToLogin} style={styles.back}>
				<Ionicons name="arrow-back" size={16} color={colors.primaryLight} />
				<Text style={styles.link}>Back to sign in</Text>
			</Pressable>
		</Screen>
	);
}

const styles = StyleSheet.create({
	top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: space.md },
	brand: { flexDirection: "row", alignItems: "center", gap: 6 },
	card: { marginTop: 40, padding: space.xl },
	iconWrap: {
		alignSelf: "center",
		width: 64,
		height: 64,
		borderRadius: 22,
		backgroundColor: colors.primarySoft,
		alignItems: "center",
		justifyContent: "center",
		marginBottom: space.lg,
	},
	lead: { textAlign: "center", fontSize: 14, lineHeight: 20, marginTop: 6, marginBottom: space.xl },
	note: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, marginTop: space.md },
	back: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, marginTop: space.xl },
	link: { color: colors.primaryLight, fontSize: 14, fontWeight: "700" },
});
