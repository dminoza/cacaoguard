// src/screens/CacaoguardMobileForgotPassword/index.tsx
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

export default function CacaoguardMobileForgotPassword() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState("");

  const notify = (title: string, msg: string) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${msg}`);
    } else {
      const { Alert } = require("react-native");
      Alert.alert(title, msg);
    }
  };

  const handleSendReset = () => {
    if (!email.trim()) {
      notify("Missing email", "Please enter your registered email.");
      return;
    }
    notify("Reset link sent", `A reset link was sent to ${email}.`);
  };

  const goBackToLogin = () => {
    // If we can go back in the stack, use it; otherwise navigate to Login.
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
            source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/e0tyjj6h_expires_30_days.png" }}
            resizeMode="stretch"
            style={styles.image}
          />
        </View>

        <View style={styles.column}>
          <View style={styles.row2}>
            <Image
              source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/e2n8gddn_expires_30_days.png" }}
              resizeMode="stretch"
              style={styles.image2}
            />
            <View style={styles.row3}>
              <Image
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/mi298cbc_expires_30_days.png" }}
                resizeMode="stretch"
                style={styles.image3}
              />
              <Text style={styles.text2}>{"CacaoGuard"}</Text>
            </View>
          </View>

          <View style={styles.column2}>
            <View style={styles.column3}>
              <Text style={styles.text3}>{"Reset Password"}</Text>
              <Text style={styles.text4}>
                {"Verify your farm identity and regain secure agricultural diagnostic sweep logs."}
              </Text>
            </View>

            <Image
              source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/j0jveucx_expires_30_days.png" }}
              resizeMode="stretch"
              style={styles.image4}
            />

            <View style={styles.column3}>
              <Text style={styles.text5}>{"Registered Email"}</Text>
              <View style={styles.row4}>
                <Image
                  source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/6v8mxyfn_expires_30_days.png" }}
                  resizeMode="stretch"
                  style={styles.image5}
                />
                <TextInput
                  placeholder="juan@cacaoguard.com"
                  value={email}
                  onChangeText={setEmail}
                  style={styles.input}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            <View>
              <TouchableOpacity onPress={handleSendReset} activeOpacity={0.85}>
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  colors={["#1D3027", "#72B84A"]}
                  style={styles.button}
                >
                  <Text style={styles.text6}>{"Send Reset Link"}</Text>
                </LinearGradient>
              </TouchableOpacity>

              <View style={styles.button2}>
                <Text style={styles.text7}>
                  {"Encrypted links expire in 15 minutes."}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.buttonRow} onPress={goBackToLogin}>
          <Image
            source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/82vhdzvw_expires_30_days.png" }}
            resizeMode="stretch"
            style={styles.image6}
          />
          <Text style={styles.text8}>{"Back to Sign In"}</Text>
        </TouchableOpacity>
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
    marginBottom: 16,
  },
  button2: {
    alignItems: "center",
    backgroundColor: "#F4F6F1",
    borderColor: "#E7DCCF",
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 12,
  },
  buttonRow: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E7DCCF",
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 13,
    paddingHorizontal: 16,
    marginLeft: 20,
    marginBottom: 40,
  },
  column: { padding: 20 },
  column2: {
    backgroundColor: "#FFFDF8",
    borderColor: "#E7DCCF",
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
  },
  column3: { marginBottom: 24 },
  image: { width: 71, height: 17 },
  image2: { borderRadius: 16, width: 32, height: 32, marginRight: 12 },
  image3: { borderRadius: 999, width: 24, height: 24, marginRight: 8 },
  image4: { borderRadius: 20, height: 120, marginBottom: 24 },
  image5: {
    borderRadius: 18,
    width: 16,
    height: 16,
    marginLeft: 16,
    marginRight: 10,
  },
  image6: { borderRadius: 999, width: 16, height: 16, marginRight: 8 },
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
  row2: { flexDirection: "row", alignItems: "center", marginBottom: 24 },
  row3: { flexDirection: "row", alignItems: "center" },
  row4: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F6F1",
    borderColor: "#E7DCCF",
    borderRadius: 18,
    borderWidth: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F4F6F1",
    borderRadius: 44,
    paddingBottom: 160,
  },
  text: { color: "#29483A", fontSize: 14, fontWeight: "bold" },
  text2: { color: "#1D3027", fontSize: 16, fontWeight: "bold" },
  text3: {
    color: "#1D3027",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  text4: { color: "#617169", fontSize: 14 },
  text5: {
    color: "#1D3027",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text6: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  text7: { color: "#617169", fontSize: 13 },
  text8: { color: "#1D3027", fontSize: 14, fontWeight: "bold" },
});