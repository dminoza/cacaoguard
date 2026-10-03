// src/screens/CacaoguardMobileFarmerProfile.tsx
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
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { AuthContext } from "../../context/AuthContext";
export default function CacaoguardMobileFarmerProfile() {
  const navigation = useNavigation<any>();
  const { setUserRole } = useContext(AuthContext);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");

  const handleSaveChanges = () => {
    if (!fullName || !email) {
      Alert.alert("Missing info", "Please fill in at least your name and email.");
      return;
    }
    Alert.alert("Saved", "Your profile has been updated.");
  };

  const handleUpdatePassword = () => {
    if (!currentPw || !newPw || !confirmPw) {
      Alert.alert("Missing info", "Please fill in all password fields.");
      return;
    }
    if (newPw !== confirmPw) {
      Alert.alert("Mismatch", "New password and confirmation do not match.");
      return;
    }
    Alert.alert("Updated", "Your password has been changed.");
    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
  };

 const handleSignOut = () => {
  console.log(">>> [PROFILE] handleSignOut called");
  Alert.alert("Sign Out", "Are you sure you want to sign out?", [
    { text: "Cancel", style: "cancel" },
    {
      text: "Sign Out",
      style: "destructive",
      onPress: () => {
        console.log(">>> [PROFILE] calling setUserRole(null)");
        setUserRole(null);
        console.log(">>> [PROFILE] setUserRole(null) returned");
      },
    },
  ]);
};
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 120 }} // space for floating tab bar
        keyboardShouldPersistTaps="handled"
      >
        <View>
          {/* Top status bar */}
          <View style={styles.row}>
            <Text style={styles.text}>{"9:41"}</Text>
            <Image
              source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ri27x27u_expires_30_days.png" }}
              resizeMode="stretch"
              style={styles.image}
            />
          </View>

          {/* Location bar */}
          <View style={styles.row2}>
            <View style={styles.row3}>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/d9dgqmao_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image2}
              />
              <Text style={styles.text2}>{"Initao, Misamis Oriental"}</Text>
            </View>
            <Image
              source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k1bsrfy8_expires_30_days.png" }}
              resizeMode="stretch"
              style={styles.image3}
            />
          </View>

          {/* Header */}
          <View style={styles.column}>
            <Text style={styles.text3}>{"My Profile Settings"}</Text>
            <Text style={styles.text4}>
              {"Manage your personal agricultural credentials and notification settings"}
            </Text>
          </View>

          {/* Personal Info */}
          <View style={styles.column2}>
            <Text style={styles.text5}>{"Personal Information"}</Text>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"Full Name"}</Text>
              <TextInput
                placeholder="Juan Dela Cruz"
                value={fullName}
                onChangeText={setFullName}
                style={styles.input}
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"Email Address"}</Text>
              <TextInput
                placeholder="farmer@cacaoguard.ph"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"Phone Number"}</Text>
              <TextInput
                placeholder="+63 912 345 6789"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"Location"}</Text>
              <TextInput
                placeholder="Initao, Misamis Oriental"
                value={location}
                onChangeText={setLocation}
                style={styles.input}
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSaveChanges}>
              <Text style={styles.text7}>{"Save Changes"}</Text>
            </TouchableOpacity>
          </View>

          {/* Notification Rules */}
          <View style={styles.column4}>
            <Text style={styles.text5}>{"Notification Rules"}</Text>

            <View style={styles.row4}>
              <View>
                <Text style={styles.text8}>{"Email Alerts"}</Text>
                <Text style={styles.text9}>{"Receive PDF diagnostic logs"}</Text>
              </View>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/vaohk3aq_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image4}
              />
            </View>

            <View style={styles.row4}>
              <View>
                <Text style={styles.text10}>{"Push Notifications"}</Text>
                <Text style={styles.text9}>{"Instant pathogen alarms"}</Text>
              </View>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/qk2q7xme_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image4}
              />
            </View>

            <View style={styles.row4}>
              <View>
                <Text style={styles.text11}>{"Critical Alerts Only"}</Text>
                <Text style={styles.text9}>{"Skip mild or warnings logs"}</Text>
              </View>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/l0yxo4al_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image4}
              />
            </View>

            <View style={styles.row5}>
              <View>
                <Text style={styles.text12}>{"Weekly Summary Report"}</Text>
                <Text style={styles.text13}>{"Drone overview and logs"}</Text>
              </View>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/bli8zbfl_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image4}
              />
            </View>
          </View>

          {/* Change Password */}
          <View style={styles.column4}>
            <Text style={styles.text5}>{"Change Password"}</Text>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"Current Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={currentPw}
                onChangeText={setCurrentPw}
                secureTextEntry
                style={styles.input2}
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"New Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={newPw}
                onChangeText={setNewPw}
                secureTextEntry
                style={styles.input2}
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text6}>{"Confirm Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={confirmPw}
                onChangeText={setConfirmPw}
                secureTextEntry
                style={styles.input2}
              />
            </View>

            <TouchableOpacity style={styles.button2} onPress={handleUpdatePassword}>
              <Text style={styles.text14}>{"Update Password"}</Text>
            </TouchableOpacity>
          </View>

          {/* Account Details */}
          <View style={styles.column5}>
            <Text style={styles.text5}>{"Account Details"}</Text>

            <View style={styles.row4}>
              <Text style={styles.text15}>{"Role"}</Text>
              <View style={styles.view}>
                <Text style={styles.text16}>{"Farmer"}</Text>
              </View>
            </View>

            <View style={styles.row4}>
              <Text style={styles.text15}>{"Member Since"}</Text>
              <Text style={styles.text2}>{"January 2026"}</Text>
            </View>

            <View style={styles.row4}>
              <Text style={styles.text15}>{"Linked Farm"}</Text>
              <Text style={styles.text2}>{"1 Active"}</Text>
            </View>

            <View style={styles.box} />

            <TouchableOpacity
  style={styles.button3}
  onPress={() => {
    console.log(">>> SIGN OUT PRESSED");
    setUserRole(null);
  }}
>
  <Text style={styles.text17}>{"Sign Out Account"}</Text>
</TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  box: { height: 1, backgroundColor: "#E7D8C6", marginBottom: 13, marginLeft: 16 },
  button: {
    alignSelf: "flex-start",
    backgroundColor: "#4F875E",
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 29,
    marginLeft: 16,
  },
  button2: {
    alignSelf: "flex-start",
    borderColor: "#315846",
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginLeft: 16,
  },
  button3: {
    alignItems: "center",
    borderColor: "#D96B4A",
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 10,
    marginLeft: 16,
  },
  column: { paddingVertical: 6 },
  column2: {
    backgroundColor: "#FFFDF8",
    borderColor: "#E7D8C6",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 16,
    paddingRight: 16,
    marginTop: 12,
    marginHorizontal: 20,
  },
  column3: { marginBottom: 14, marginLeft: 16 },
  column4: {
    backgroundColor: "#FFFDF8",
    borderColor: "#E7D8C6",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 16,
    paddingRight: 16,
    marginTop: 20,
    marginHorizontal: 20,
  },
  column5: {
    backgroundColor: "#FFFDF8",
    borderColor: "#E7D8C6",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 16,
    paddingRight: 16,
    marginTop: 20,
    marginBottom: 40,
    marginHorizontal: 20,
  },
  image: { width: 71, height: 17 },
  image2: { width: 16, height: 16, marginRight: 6 },
  image3: { borderRadius: 18, width: 36, height: 36 },
  image4: { borderRadius: 20, width: 40, height: 22 },
  input: {
    color: "#1D3027",
    fontSize: 13,
    backgroundColor: "#F4F6F1",
    borderColor: "#E7D8C6",
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
  },
  input2: {
    color: "#617169",
    fontSize: 12,
    backgroundColor: "#F4F6F1",
    borderColor: "#E7D8C6",
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 24,
  },
  row2: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  row3: { flexDirection: "row", alignItems: "center" },
  row4: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    marginLeft: 16,
  },
  row5: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 16,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F4F6F1",
    borderRadius: 44,
  },
  text: { color: "#1D3027", fontSize: 14, fontWeight: "bold" },
  text2: { color: "#1D3027", fontSize: 13, fontWeight: "bold" },
  text3: {
    color: "#1D3027",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 2,
    marginLeft: 20,
  },
  text4: { color: "#617169", fontSize: 13, marginLeft: 20, width: 304 },
  text5: {
    color: "#1D3027",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 14,
    marginLeft: 16,
  },
  text6: {
    color: "#617169",
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 4,
  },
  text7: { color: "#FFFFFF", fontSize: 13, fontWeight: "bold" },
  text8: {
    color: "#1D3027",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 2,
    marginRight: 72,
  },
  text9: { color: "#617169", fontSize: 11 },
  text10: {
    color: "#1D3027",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 2,
    marginRight: 15,
  },
  text11: {
    color: "#1D3027",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 2,
    marginRight: 17,
  },
  text12: {
    color: "#1D3027",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 2,
  },
  text13: { color: "#617169", fontSize: 11, marginRight: 31 },
  text14: { color: "#315846", fontSize: 13, fontWeight: "bold" },
  text15: { color: "#617169", fontSize: 13 },
  text16: { color: "#4F875E", fontSize: 11, fontWeight: "bold" },
  text17: { color: "#D96B4A", fontSize: 13, fontWeight: "bold" },
  view: {
    backgroundColor: "#E8F1E0",
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
});