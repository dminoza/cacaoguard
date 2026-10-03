// src/screens/CacaoguardMobileLogin/index.tsx
import React, { useState, useContext } from "react";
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

import { AuthContext } from "../../context/AuthContext";

export default function CacaoguardMobileLogin() {
  const navigation = useNavigation<any>();
  const { setUserRole } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const cleaned = email.toLowerCase().trim();

    if (cleaned === "admin@cacaoguard.ph") {
      setUserRole("admin");
    } else if (cleaned === "farmer@cacaoguard.ph") {
      setUserRole("farmer");
    } else {
      const msg = `Invalid credentials. Try admin@cacaoguard.ph or farmer@cacaoguard.ph`;
      if (Platform.OS === "web") {
        window.alert(msg);
      } else {
        const { Alert } = require("react-native");
        Alert.alert("Login failed", msg);
      }
    }
  };

  const goToSignup = () => navigation.navigate("Signup");
  const goToForgot = () => navigation.navigate("ForgotPassword");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} keyboardShouldPersistTaps="handled">
        <View style={styles.row}>
          <Text style={styles.text}>{"9:41"}</Text>
          <Image
            source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/lbto3tdp_expires_30_days.png" }}
            resizeMode="stretch"
            style={styles.image}
          />
        </View>

        <Image
          source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/xqpz474r_expires_30_days.png" }}
          resizeMode="stretch"
          style={styles.image2}
        />

        <View style={styles.column}>
          <View style={styles.column2}>
            <View style={styles.column3}>
              <Text style={styles.text2}>{"Welcome Back"}</Text>
              <Text style={styles.text3}>{"Sign in to monitor Initao Cacao Farm."}</Text>
            </View>

            <View style={styles.column3}>
              <View style={styles.column4}>
                <Text style={styles.text4}>{"Email Address"}</Text>
                <View style={styles.row2}>
                  <Image
                    source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/7s9ekeeo_expires_30_days.png" }}
                    resizeMode="stretch"
                    style={styles.image3}
                  />
                  <TextInput
                    placeholder="farmer@cacaoguard.ph"
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                </View>
              </View>

              <View>
                <View style={styles.row3}>
                  <Text style={styles.text5}>{"Password"}</Text>
                  <TouchableOpacity onPress={goToForgot}>
                    <Text style={styles.text6}>{"Forgot?"}</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.row2}>
                  <Image
                    source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/is7dwksa_expires_30_days.png" }}
                    resizeMode="stretch"
                    style={styles.image3}
                  />
                  <TextInput
                    placeholder="••••••••••••"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                    autoCapitalize="none"
                  />
                  <Image
                    source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jf1s5hw0_expires_30_days.png" }}
                    resizeMode="stretch"
                    style={[styles.image5, { marginRight: 16 }]}
                  />
                </View>
              </View>
            </View>

            <View>
              <TouchableOpacity onPress={handleLogin} activeOpacity={0.85}>
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  colors={["#1D3027", "#72B84A"]}
                  style={styles.button}
                >
                  <Text style={styles.text8}>{"Sign In to Dashboard"}</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity onPress={goToSignup} style={styles.view}>
                <Text style={styles.text9}>{"Don't have an account? Sign Up"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.column5}>
            <View style={styles.row5}>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/7k2wta3w_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image6}
              />
              <Text style={styles.text10}>{"DEMO CREDENTIALS"}</Text>
            </View>
            <View style={styles.column6}>
              <Text style={styles.text11}>{"Admin: admin@cacaoguard.ph"}</Text>
              <Text style={styles.text12}>{"Farmer: farmer@cacaoguard.ph"}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  button: {
    alignItems: "center",
    borderRadius: 18,
    paddingVertical: 16,
    marginBottom: 12,
    width: "100%",
  },
  column: { padding: 20 },
  column2: {
    backgroundColor: "#FFFDF8",
    borderColor: "#E7DCCF",
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
    marginBottom: 16,
  },
  column3: { marginBottom: 20 },
  column4: { marginBottom: 14 },
  column5: {
    backgroundColor: "#F4F6F1",
    borderColor: "#D3A94D",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 16,
    paddingRight: 16,
  },
  column6: { marginLeft: 16 },
  image: { width: 71, height: 17 },
  image2: { borderRadius: 28, height: 280 },
  image3: {
    borderRadius: 18,
    width: 16,
    height: 16,
    marginLeft: 16,
    marginRight: 10,
  },
  image5: { borderRadius: 18, width: 16, height: 16 },
  image6: { width: 6, height: 6, marginRight: 6 },
  input: {
    color: "#1D3027",
    fontSize: 15,
    marginRight: 4,
    flex: 1,
    paddingVertical: 14,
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
  },
  row3: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  row5: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginLeft: 16,
  },
  scrollView: { flex: 1, backgroundColor: "#F4F6F1", borderRadius: 44 },
  text: { color: "#29483A", fontSize: 14, fontWeight: "bold" },
  text2: {
    color: "#1D3027",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text3: { color: "#617169", fontSize: 14 },
  text4: {
    color: "#1D3027",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text5: { color: "#1D3027", fontSize: 11, fontWeight: "bold" },
  text6: { color: "#2D7B74", fontSize: 13, fontWeight: "bold" },
  text8: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  text9: { color: "#7A6858", fontSize: 14 },
  text10: { color: "#617169", fontSize: 11, fontWeight: "bold" },
  text11: { color: "#1D3027", fontSize: 13, marginBottom: 4 },
  text12: { color: "#1D3027", fontSize: 13 },
  view: { alignItems: "center" },
});