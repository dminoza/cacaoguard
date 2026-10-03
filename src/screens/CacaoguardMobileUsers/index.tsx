// src/screens/CacaoguardMobileUsers/index.tsx
import React, { useState } from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Platform,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

type Role = "Admin" | "Farmer" | "Technician";

type User = {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
};

const INITIAL_USERS: User[] = [
  { id: "1", initials: "PP",  name: "Pia Pacana",             email: "pacana.pia123@gmail.com",         role: "Admin",      active: true  },
  { id: "2", initials: "RJS", name: "Raizhi Jane Sarino",     email: "sarino.raizhi25@gmail.com",       role: "Farmer",     active: true  },
  { id: "3", initials: "DM",  name: "Deborah May Macaubos",   email: "macaubos.deborahmay25@gmail.com", role: "Technician", active: true  },
  { id: "4", initials: "JG",  name: "Jereve Gulay",           email: "gulay.jereve20@gmail.com",        role: "Farmer",     active: false },
  { id: "5", initials: "CDP", name: "Carl Derick Pimentel",   email: "pimentel.carlderick@gmail.com",   role: "Technician", active: true  },
];

const ROLES: Role[] = ["Admin", "Farmer", "Technician"];

const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 3)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");

export default function CacaoguardMobileUsers() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Admin");

  const notify = (title: string, msg: string) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${msg}`);
    } else {
      Alert.alert(title, msg);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFullName("");
    setEmail("");
    setRole("Admin");
  };

  const handleAddUser = () => {
    resetForm();
    notify("New user", "Fill in the form below and tap Save Changes.");
  };

  const handleEditUser = (u: User) => {
    setEditingId(u.id);
    setFullName(u.name);
    setEmail(u.email);
    setRole(u.role);
  };

  const handleSave = () => {
    if (!fullName.trim() || !email.trim()) {
      notify("Missing info", "Please enter both name and email.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      notify("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (editingId) {
      // Update existing
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingId
            ? { ...u, name: fullName, email, role, initials: initialsOf(fullName) }
            : u
        )
      );
      notify("Saved", `${fullName}'s profile has been updated.`);
    } else {
      // Add new
      const newUser: User = {
        id: String(Date.now()),
        initials: initialsOf(fullName) || "NU",
        name: fullName,
        email,
        role,
        active: true,
      };
      setUsers((prev) => [...prev, newUser]);
      notify("Added", `${fullName} has been added to the directory.`);
    }
    resetForm();
  };

  const handleDelete = (u: User) => {
    const doDelete = () => {
      setUsers((prev) => prev.filter((x) => x.id !== u.id));
      if (editingId === u.id) resetForm();
    };

    if (Platform.OS === "web") {
      if (window.confirm(`Delete ${u.name}?`)) doDelete();
    } else {
      Alert.alert("Delete user", `Remove ${u.name} from the directory?`, [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: doDelete },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.column}>
          {/* Header */}
          <View style={styles.row}>
            <Text style={styles.text}>{"9:41"}</Text>
            <Image
              source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k0tcfagt_expires_30_days.png" }}
              resizeMode="stretch"
              style={styles.image}
            />
          </View>

          <View style={styles.row2}>
            <View>
              <Text style={styles.text2}>{"Users"}</Text>
              <Text style={styles.text3}>{"Organization directory"}</Text>
            </View>
            <TouchableOpacity onPress={handleAddUser} activeOpacity={0.85}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                colors={["#173D2C", "#2D7B74"]}
                style={styles.button}
              >
                <Text style={styles.text4}>{"+ Add User"}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Edit / Create form */}
          <View style={styles.column2}>
            <View style={styles.row3}>
              <Text style={styles.text5}>
                {editingId ? "Edit User Profile" : "New User"}
              </Text>
              {editingId && (
                <TouchableOpacity onPress={resetForm}>
                  <Text style={styles.text7}>{"Cancel"}</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.column3}>
              <View style={styles.column4}>
                <Text style={styles.text6}>{"Full Name"}</Text>
                <TextInput
                  placeholder="Juan Dela Cruz"
                  value={fullName}
                  onChangeText={setFullName}
                  style={styles.input}
                />
              </View>

              <View style={styles.column4}>
                <Text style={styles.text6}>{"Email Address"}</Text>
                <TextInput
                  placeholder="juan@cacaoguard.com"
                  value={email}
                  onChangeText={setEmail}
                  style={styles.input}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>

              <View>
                <Text style={styles.text6}>{"System Role"}</Text>
                <View style={styles.roleRow}>
                  {ROLES.map((r) => (
                    <TouchableOpacity
                      key={r}
                      style={[
                        styles.rolePill,
                        role === r && styles.rolePillActive,
                      ]}
                      onPress={() => setRole(r)}
                    >
                      <Text
                        style={
                          role === r ? styles.rolePillTextActive : styles.rolePillText
                        }
                      >
                        {r}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.button2} onPress={handleSave}>
              <Text style={styles.text8}>
                {editingId ? "Save Changes" : "Create User"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Directory */}
          <View style={styles.column5}>
            <Text style={styles.text9}>{"Organization Directory"}</Text>
            <View style={styles.column6}>
              {users.map((u) => (
                <View key={u.id} style={styles.row5}>
                  <TouchableOpacity
                    style={styles.avatar}
                    onPress={() => handleEditUser(u)}
                  >
                    <Text style={styles.text8}>{u.initials}</Text>
                  </TouchableOpacity>

                  <View style={styles.column7}>
                    <Text style={styles.text10}>{u.name}</Text>
                    <Text style={styles.text11}>{u.email}</Text>
                    <View style={styles.row6}>
                      <View style={styles.view}>
                        <Text style={styles.text12}>{u.role}</Text>
                      </View>
                      <Text style={u.active ? styles.text13 : styles.text16}>
                        {u.active ? "Active" : "Inactive"}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.row7}>
                    <TouchableOpacity onPress={() => handleEditUser(u)}>
                      <Image
                        source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/txe73ams_expires_30_days.png" }}
                        resizeMode="stretch"
                        style={styles.image4}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(u)}>
                      <Image
                        source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/9glr6qt9_expires_30_days.png" }}
                        resizeMode="stretch"
                        style={styles.image2}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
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
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  button2: {
    alignItems: "center",
    backgroundColor: "#173D2C",
    borderRadius: 16,
    paddingVertical: 12,
  },
  column: { marginBottom: 8 },
  column2: {
    backgroundColor: "#FFFDF8",
    borderColor: "#DCE5DD",
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    margin: 20,
    shadowColor: "#2C35300D",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 8,
  },
  column3: { marginBottom: 16 },
  column4: { marginBottom: 12 },
  column5: { paddingRight: 20 },
  column6: { marginLeft: 20 },
  column7: { flex: 1, marginRight: 12 },
  image: { width: 71, height: 17 },
  image2: { width: 16, height: 16 },
  image4: { borderRadius: 11, width: 40, height: 22, marginRight: 10 },
  input: {
    color: "#1D3027",
    fontSize: 13,
    backgroundColor: "#F4F6F1",
    borderColor: "#DCE5DD",
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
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
  row3: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  row5: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFDF8",
    borderColor: "#DCE5DD",
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginBottom: 8,
  },
  row6: { flexDirection: "row", alignItems: "center", paddingVertical: 4 },
  row7: { flexDirection: "row", alignItems: "center" },
  roleRow: {
    flexDirection: "row",
    backgroundColor: "#F4F6F1",
    borderColor: "#DCE5DD",
    borderRadius: 16,
    borderWidth: 1,
    padding: 3,
  },
  rolePill: {
    flex: 1,
    alignItems: "center",
    borderRadius: 999,
    paddingVertical: 9,
  },
  rolePillActive: { backgroundColor: "#173D2C" },
  rolePillText: { color: "#617169", fontSize: 12, fontWeight: "bold" },
  rolePillTextActive: { color: "#FFFFFF", fontSize: 12, fontWeight: "bold" },
  avatar: {
    backgroundColor: "#2D7B74",
    borderRadius: 20,
    padding: 11,
    marginRight: 12,
    minWidth: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: { flex: 1, backgroundColor: "#F4F6F1", borderRadius: 44 },
  text: { color: "#1D3027", fontSize: 14, fontWeight: "bold" },
  text2: {
    color: "#1D3027",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 2,
    marginRight: 49,
  },
  text3: { color: "#617169", fontSize: 12 },
  text4: { color: "#FFFDF8", fontSize: 12, fontWeight: "bold" },
  text5: { color: "#1D3027", fontSize: 16, fontWeight: "bold" },
  text6: {
    color: "#1D3027",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text7: { color: "#2D7B74", fontSize: 13, fontWeight: "bold" },
  text8: { color: "#FFFDF8", fontSize: 13, fontWeight: "bold" },
  text9: {
    color: "#1D3027",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
    marginLeft: 20,
  },
  text10: {
    color: "#1D3027",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 2,
  },
  text11: { color: "#617169", fontSize: 11, marginBottom: 2 },
  text12: { color: "#617169", fontSize: 9, fontWeight: "bold" },
  text13: { color: "#5A7A3F", fontSize: 10, fontWeight: "bold" },
  text16: { color: "#617169", fontSize: 10, fontWeight: "bold" },
  view: {
    backgroundColor: "#DCE5DD",
    borderRadius: 999,
    paddingVertical: 2,
    paddingHorizontal: 6,
    marginRight: 6,
  },
});