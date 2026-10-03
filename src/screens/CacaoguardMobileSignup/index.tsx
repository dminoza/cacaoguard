// src/screens/CacaoguardMobileSignup/index.tsx
import React, { useState } from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function CacaoguardMobileSignup() {
  const navigation = useNavigation<any>();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"farmer" | "admin">("farmer");
  const [farmName, setFarmName] = useState("");

  const notify = (title: string, msg: string) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${msg}`);
    } else {
      const { Alert } = require("react-native");
      Alert.alert(title, msg);
    }
  };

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
    notify(
      "Account created",
      `Welcome, ${fullName}! You can now sign in with ${email}.`
    );
    // In a real app you'd send this to a backend, then navigate to Login:
    // navigation.navigate("Login");
  };

  const goToLogin = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate("Login");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} keyboardShouldPersistTaps="handled">
        <View style={styles.row}>
          <Text style={styles.text}>{"9:41"}</Text>
          <Image
            source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/yfy0ybjj_expires_30_days.png" }}
            resizeMode="stretch"
            style={styles.image}
          />
        </View>

        <Image
          source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/rscjtq92_expires_30_days.png" }}
          resizeMode="stretch"
          style={styles.image2}
        />

        <View style={styles.column}>
          <View style={styles.column2}>
            <Text style={styles.text2}>{"Create Account"}</Text>
            <Text style={styles.text3}>
              {"Register Initao Cacao Farm to start AI sweeps."}
            </Text>
          </View>

          <View style={styles.column2}>
            <View style={styles.column3}>
              <Text style={styles.text4}>{"Full Name"}</Text>
              <TextInput
                placeholder="Juan Dela Cruz"
                value={fullName}
                onChangeText={setFullName}
                style={styles.input}
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text4}>{"Email Address"}</Text>
              <TextInput
                placeholder="juan@cacaoguard.com"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text4}>{"Password"}</Text>
              <TextInput
                placeholder="••••••••••••"
                value={password}
                onChangeText={setPassword}
                style={styles.input}
                secureTextEntry
                autoCapitalize="none"
              />
            </View>

            <View style={styles.column3}>
              <Text style={styles.text4}>{"Account Role"}</Text>
              <View style={styles.row2}>
                <TouchableOpacity
                  style={[styles.roleButton, role === "farmer" && styles.roleButtonActive]}
                  onPress={() => setRole("farmer")}
                >
                  <Text
                    style={role === "farmer" ? styles.text5 : styles.text6}
                  >
                    {"Farmer / Owner"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.roleButton, role === "admin" && styles.roleButtonActive]}
                  onPress={() => setRole("admin")}
                >
                  <Text
                    style={role === "admin" ? styles.text5 : styles.text6}
                  >
                    {"System Admin"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {role === "farmer" && (
              <View>
                <Text style={styles.text4}>{"Farm Name"}</Text>
                <TextInput
                  placeholder="Initao Cacao Farm"
                  value={farmName}
                  onChangeText={setFarmName}
                  style={styles.input}
                />
              </View>
            )}
          </View>

          <View style={styles.column4}>
            <TouchableOpacity onPress={handleCreateAccount} activeOpacity={0.85}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                colors={["#1D3027", "#72B84A"]}
                style={styles.button2}
              >
                <Text style={styles.text7}>{"Create Account"}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.view2} onPress={goToLogin}>
              <Text style={styles.text8}>
                {"Already have an account? Sign In"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  roleButton: {
    flex: 1,
    alignItems: "center",
    borderRadius: 999,
    paddingVertical: 9,
    marginRight: 2,
  },
  roleButtonActive: {
    backgroundColor: "#1D3027",
  },
  button2: {
    alignItems: "center",
    borderRadius: 18,
    paddingVertical: 16,
    marginBottom: 10,
  },
  column: { paddingTop: 16, paddingHorizontal: 16 },
  column2: { marginBottom: 16 },
  column3: { marginBottom: 12 },
  column4: { marginBottom: 49 },
  image: { width: 71, height: 17 },
  image2: { borderRadius: 24, height: 160 },
  input: {
    color: "#1D3027",
    fontSize: 15,
    backgroundColor: "#F4F6F1",
    borderColor: "#E7DCCF",
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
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
    alignItems: "center",
    backgroundColor: "#F4F6F1",
    borderColor: "#E7DCCF",
    borderRadius: 18,
    borderWidth: 1,
    padding: 3,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F4F6F1",
    borderRadius: 44,
    paddingBottom: 38,
  },
  text: { color: "#29483A", fontSize: 14, fontWeight: "bold" },
  text2: {
    color: "#1D3027",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  text3: { color: "#617169", fontSize: 14 },
  text4: {
    color: "#1D3027",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 4,
  },
  text5: { color: "#FFFFFF", fontSize: 12, fontWeight: "bold" },
  text6: { color: "#617169", fontSize: 12, fontWeight: "bold" },
  text7: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  text8: { color: "#7A6858", fontSize: 14 },
  view2: { alignItems: "center" },
});