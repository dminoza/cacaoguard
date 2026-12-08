// src/screens/CacaoguardMobileUsers/index.tsx
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Avatar, Badge, Button, Card, confirm, Field, Header, notify, Screen, Section, Segmented } from "../../ui";
import { colors, space, Tone, type } from "../../theme";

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

export default function CacaoguardMobileUsers({ navigation }: any) {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Admin");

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
    confirm("Delete user", `Remove ${u.name} from the directory?`, "Delete", () => {
      setUsers((prev) => prev.filter((x) => x.id !== u.id));
      if (editingId === u.id) resetForm();
    });
  };

  const roleTone: Record<Role, Tone> = { Admin: "accent", Farmer: "success", Technician: "info" };

  return (
    <Screen tabs={false}>
      <Header
        onBack={() => navigation.goBack()}
        title="Users"
        subtitle={`Organization directory · ${users.length} members`}
        right={<Button title="Add user" icon="person-add" size="sm" onPress={handleAddUser} />}
      />

      <Card style={[{ marginTop: space.lg }, editingId ? { borderColor: colors.primaryLight, borderWidth: 1.5 } : null]}>
        <View style={styles.formHead}>
          <View style={styles.formIcon}>
            <Ionicons name={editingId ? "create" : "person-add"} size={16} color={colors.primary} />
          </View>
          <Text style={[type.subtitle, { flex: 1 }]}>{editingId ? "Edit user profile" : "New user"}</Text>
          {editingId ? <Button title="Cancel" variant="ghost" size="sm" onPress={resetForm} /> : null}
        </View>

        <Field label="Full name" icon="person-outline" placeholder="Juan Dela Cruz" value={fullName} onChangeText={setFullName} />
        <Field
          label="Email address"
          icon="mail-outline"
          placeholder="juan@cacaoguard.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <Text style={[type.label, { color: colors.text, marginBottom: 8 }]}>System role</Text>
        <Segmented
          options={ROLES.map((r) => ({ key: r, label: r }))}
          value={role}
          onChange={setRole}
          style={{ marginBottom: space.lg }}
        />
        <Button title={editingId ? "Save changes" : "Create user"} icon="checkmark" onPress={handleSave} />
      </Card>

      <Section title="Organization directory">
        <Card style={{ paddingVertical: 4 }}>
          {users.map((u, i) => (
            <Pressable
              key={u.id}
              onPress={() => handleEditUser(u)}
              style={({ pressed }) => [
                styles.user,
                i === users.length - 1 && { borderBottomWidth: 0 },
                (pressed || editingId === u.id) && { backgroundColor: colors.surfaceAlt },
              ]}
            >
              <View>
                <Avatar initials={u.initials} tone={roleTone[u.role]} size={44} />
                <View style={[styles.presence, { backgroundColor: u.active ? colors.success : colors.borderStrong }]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[type.body, { fontWeight: "700" }]} numberOfLines={1}>{u.name}</Text>
                <Text style={type.small} numberOfLines={1}>{u.email}</Text>
                <View style={styles.userMeta}>
                  <Badge label={u.role} tone={roleTone[u.role]} />
                  <Text style={[type.small, { color: u.active ? colors.success : colors.textSubtle, fontWeight: "600" }]}>
                    {u.active ? "Active" : "Inactive"}
                  </Text>
                </View>
              </View>
              <View style={styles.actions}>
                <Pressable onPress={() => handleEditUser(u)} hitSlop={6} style={styles.action} accessibilityLabel={`Edit ${u.name}`}>
                  <Ionicons name="create-outline" size={17} color={colors.primary} />
                </Pressable>
                <Pressable
                  onPress={() => handleDelete(u)}
                  hitSlop={6}
                  style={[styles.action, { backgroundColor: colors.dangerSoft }]}
                  accessibilityLabel={`Delete ${u.name}`}
                >
                  <Ionicons name="trash-outline" size={17} color={colors.danger} />
                </Pressable>
              </View>
            </Pressable>
          ))}
        </Card>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  formHead: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: space.lg },
  formIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  user: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  presence: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  userMeta: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  actions: { flexDirection: "row", gap: 6 },
  action: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
});
