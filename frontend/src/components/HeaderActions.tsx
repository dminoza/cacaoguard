import React, { useContext } from "react";
import { Pressable, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";
import { Avatar, IconButton } from "../ui";

// Bell (admin alerts) + avatar (profile) in the top-right of each tab screen.
// These pages live outside the tab bar so it can stay at 4 tabs.
export default function HeaderActions() {
	const navigation = useNavigation<any>();
	const { user, userRole } = useContext(AuthContext);
	return (
		<View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
			{userRole === "admin" ? <IconButton icon="notifications-outline" label="Alerts" badge onPress={() => navigation.navigate("Alerts")} /> : null}
			<Pressable onPress={() => navigation.navigate("Profile")} accessibilityRole="button" accessibilityLabel="Profile" hitSlop={6}>
				<Avatar initials={(user?.username ?? "?").slice(0, 2).toUpperCase()} size={40} tone="accent" />
			</Pressable>
		</View>
	);
}
