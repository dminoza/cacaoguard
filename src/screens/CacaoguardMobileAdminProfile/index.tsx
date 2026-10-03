// src/screens/CacaoguardMobileAdminProfile/index.tsx
import React, { useState, useContext } from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthContext } from "../../context/AuthContext";

export default function CacaoguardMobileAdminProfile() {
  const { setUserRole } = useContext(AuthContext);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");

  const notify = (title: string, msg: string) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${msg}`);
    } else {
      Alert.alert(title, msg);
    }
  };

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

  const handleSignOut = () => {
    // Direct sign-out (works on web & native)
    setUserRole(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          {/* Header */}
          <View style={styles.row2}>
            <View style={styles.row3}>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/d9dgqmao_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image2}
              />
              <Text style={styles.text2}>{"CacaoGuard Admin"}</Text>
            </View>
            <Image
              source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k1bsrfy8_expires_30_days.png" }}
              resizeMode="stretch"
              style={styles.image3}
            />
          </View>

          <View style={styles.column}>
            <Text style={styles.text3}>{"Admin Profile"}</Text>
            <Text style={styles.text4}>
              {"Manage your administrator credentials and preferences"}
            </Text>
          </View>

          {/* Personal Info */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>{"Personal Information"}</Text>

            <View style={styles.field}>
              <Text style={styles.label}>{"Full Name"}</Text>
              <TextInput
                placeholder="Admin Name"
                value={fullName}
                onChangeText={setFullName}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>{"Email Address"}</Text>
              <TextInput
                placeholder="admin@cacaoguard.ph"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>{"Phone Number"}</Text>
              <TextInput
                placeholder="+63 912 345 6789"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={handleSave}>
              <Text style={styles.primaryBtnText}>{"Save Changes"}</Text>
            </TouchableOpacity>
          </View>

          {/* Change Password */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>{"Change Password"}</Text>

            <View style={styles.field}>
              <Text style={styles.label}>{"Current Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={currentPw}
                onChangeText={setCurrentPw}
                secureTextEntry
                style={styles.inputMuted}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>{"New Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={newPw}
                onChangeText={setNewPw}
                secureTextEntry
                style={styles.inputMuted}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>{"Confirm Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={confirmPw}
                onChangeText={setConfirmPw}
                secureTextEntry
                style={styles.inputMuted}
              />
            </View>

            <TouchableOpacity style={styles.secondaryBtn} onPress={handleUpdatePassword}>
              <Text style={styles.secondaryBtnText}>{"Update Password"}</Text>
            </TouchableOpacity>
          </View>

          {/* Account Details */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>{"Account Details"}</Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{"Role"}</Text>
              <View style={styles.rolePill}>
                <Text style={styles.rolePillText}>{"Administrator"}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{"Member Since"}</Text>
              <Text style={styles.detailValue}>{"January 2026"}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{"Managed Farms"}</Text>
              <Text style={styles.detailValue}>{"12 Active"}</Text>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
              <Text style={styles.signOutText}>{"Sign Out Account"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollView: { flex: 1, backgroundColor: "#F4F6F1", borderRadius: 44 },
  row2: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  row3: { flexDirection: "row", alignItems: "center" },
  image2: { width: 16, height: 16, marginRight: 6 },
  image3: { borderRadius: 18, width: 36, height: 36 },
  column: { paddingVertical: 6 },
  text2: { color: "#1D3027", fontSize: 13, fontWeight: "bold" },
  text3: {
    color: "#1D3027",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 2,
    marginLeft: 20,
  },
  text4: { color: "#617169", fontSize: 13, marginLeft: 20, width: 304 },
  card: {
    backgroundColor: "#FFFDF8",
    borderColor: "#E7D8C6",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 16,
    paddingRight: 16,
    marginTop: 20,
    marginHorizontal: 20,
  },
  sectionTitle: {
    color: "#1D3027",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 14,
    marginLeft: 16,
  },
  field: { marginBottom: 14, marginLeft: 16 },
  label: {
    color: "#617169",
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 4,
  },
  input: {
    color: "#1D3027",
    fontSize: 13,
    backgroundColor: "#F4F6F1",
    borderColor: "#E7D8C6",
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
  },
  inputMuted: {
    color: "#617169",
    fontSize: 12,
    backgroundColor: "#F4F6F1",
    borderColor: "#E7D8C6",
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
  },
  primaryBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#4F875E",
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 29,
    marginLeft: 16,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 13, fontWeight: "bold" },
  secondaryBtn: {
    alignSelf: "flex-start",
    borderColor: "#315846",
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginLeft: 16,
  },
  secondaryBtnText: { color: "#315846", fontSize: 13, fontWeight: "bold" },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    marginLeft: 16,
    marginRight: 0,
  },
  detailLabel: { color: "#617169", fontSize: 13 },
  detailValue: { color: "#1D3027", fontSize: 13, fontWeight: "bold" },
  rolePill: {
    backgroundColor: "#E8F1E0",
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  rolePillText: { color: "#4F875E", fontSize: 11, fontWeight: "bold" },
  divider: {
    height: 1,
    backgroundColor: "#E7D8C6",
    marginBottom: 13,
    marginLeft: 16,
  },
  signOutBtn: {
    alignItems: "center",
    borderColor: "#D96B4A",
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 10,
    marginLeft: 16,
  },
  signOutText: { color: "#D96B4A", fontSize: 13, fontWeight: "bold" },
});