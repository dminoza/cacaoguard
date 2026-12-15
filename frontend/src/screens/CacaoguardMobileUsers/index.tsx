import React, { useCallback, useContext, useEffect, useState } from "react";
import { Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../../context/AuthContext";
import { api, assignableRoles, Role, ROLE_LABEL as LABEL, User } from "../../services/api";
import { Badge, Button, Card, confirm, EmptyState, Field, Header, Screen, Section, Segmented } from "../../ui";
import { colors, radius, space, type } from "../../theme";

const roleOptions = (roles: Role[]) => roles.map((key) => ({ key, label: LABEL[key] }));

const ROLE_HELP: Record<Role, string> = {
	viewer: "Watch only: scan history and reports here; also the live video and map on the web app.",
	farmer: "The farm owner, watch only: scan history and reports here; also the live video and map on the web app.",
	operator: "Monitoring, live video, scans, missions and flight commands.",
	admin: "Also manages viewer, farmer and operator accounts.",
	superadmin: "Manages every account, including admins.",
};
const watchOnly = (r: Role) => r === "viewer" || r === "farmer";

type Msg = { ok: boolean; text: string; at: "add" | "list" | number } | null; // shown next to what it is about

function Note({ msg }: { msg: Msg }) {
	if (!msg) return null;
	return (
		<View style={[styles.note, { backgroundColor: msg.ok ? colors.successSoft : colors.dangerSoft }]}>
			<Ionicons name={msg.ok ? "checkmark-circle" : "alert-circle"} size={16} color={msg.ok ? colors.success : colors.danger} />
			<Text style={[type.small, { color: colors.text, flex: 1 }]}>{msg.text}</Text>
		</View>
	);
}

// src/screens/CacaoguardMobileUsers/index.tsx
// Users (admins only): add accounts, change roles, reset passwords, remove accounts. Same accounts as the web app.
export default function CacaoguardMobileUsers() {
	const nav = useNavigation<any>();
	const { user: me } = useContext(AuthContext);
	const roles = assignableRoles(me);
	const [users, setUsers] = useState<User[] | null>(null);
	const [loading, setLoading] = useState(false);
	const [msg, setMsg] = useState<Msg>(null);
	const [open, setOpen] = useState<number | null>(null);

	const load = useCallback(async () => {
		setLoading(true);
		try {
			setUsers(await api.listUsers());
		} catch (e: any) {
			setMsg({ ok: false, text: e.message, at: "list" });
		} finally {
			setLoading(false);
		}
	}, []);
	useEffect(() => {
		load();
	}, [load]);

	const run = async (at: "add" | "list" | number, action: () => Promise<unknown>, done: string) => {
		setMsg(null);
		try {
			await action();
			setMsg({ ok: true, text: done, at });
			await load();
			return true;
		} catch (e: any) {
			setMsg({ ok: false, text: e.message, at });
			return false;
		}
	};

	return (
		<Screen tabs={false} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.primary} />}>
			<Header title="Users" subtitle="Who can sign in to CacaoGuard, on the phone and the web app" onBack={() => nav.goBack()} />

			<AddUser
				roles={roles}
				msg={msg?.at === "add" ? msg : null}
				onAdd={(name, pw, role) => run("add", () => api.addUser(name, pw, role), `Added ${name.trim()} (${role}).`)}
			/>

			<Section title={users ? `Accounts (${users.length})` : "Accounts"}>
				{msg?.at === "list" ? <Note msg={msg} /> : null}
				{users === null ? (
					<EmptyState icon="people-outline" title={loading ? "Loading…" : "Could not load the accounts"} />
				) : (
					users.map((u) => (
						<UserCard
							key={u.id}
							user={u}
							isMe={u.id === me?.id}
							roles={roles}
							open={open === u.id}
							msg={msg?.at === u.id ? msg : null}
							onToggle={() => setOpen(open === u.id ? null : u.id)}
							onRole={(role) => run(u.id, () => api.updateUser(u.id, { role }), `${u.username} is now ${role}.`)}
							onPassword={(pw) =>
								run(u.id, () => api.updateUser(u.id, { password: pw }), `Password of ${u.username} changed; they were signed out everywhere.`)
							}
							onRemove={() =>
								confirm("Remove this account?", `${u.username} will be signed out and can no longer sign in.`, "Remove", () => {
									run("list", () => api.removeUser(u.id), `Removed ${u.username}.`).then((ok) => ok && setOpen(null));
								})
							}
						/>
					))
				)}
			</Section>
		</Screen>
	);
}

function AddUser({ roles, msg, onAdd }: { roles: Role[]; msg: Msg; onAdd: (name: string, password: string, role: Role) => Promise<boolean> }) {
	const [name, setName] = useState("");
	const [password, setPassword] = useState("");
	const [role, setRole] = useState<Role>("operator");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const submit = async () => {
		if (name.trim().length < 2) return setError("The username needs at least 2 characters.");
		if (password.length < 8) return setError("The password needs at least 8 characters.");
		setError(null);
		setBusy(true);
		const ok = await onAdd(name, password, role);
		setBusy(false);
		if (ok) {
			setName("");
			setPassword("");
		}
	};

	return (
		<Section title="Add a user">
			<Card>
				<Field label="Username" icon="person-outline" value={name} onChangeText={setName} autoCapitalize="none" autoCorrect={false} placeholder="e.g. juan" />
				<Field
					label="Password"
					icon="key-outline"
					value={password}
					onChangeText={setPassword}
					secureTextEntry
					autoCapitalize="none"
					autoCorrect={false}
					hint="At least 8 characters. Give it to the person; they can change it in their profile."
				/>
				<Text style={[type.label, { marginBottom: space.sm }]}>Role</Text>
				<Segmented options={roleOptions(roles)} value={role} onChange={setRole} />
				<Text style={[type.small, { marginTop: space.sm, marginBottom: space.lg }]}>{ROLE_HELP[role]}</Text>
				{error ? <Text style={[type.small, { color: colors.danger, marginBottom: space.md }]}>{error}</Text> : null}
				<Note msg={msg} />
				<Button title="Add user" icon="person-add-outline" variant="primary" onPress={submit} loading={busy} />
			</Card>
		</Section>
	);
}

function UserCard({
	user: u,
	isMe,
	roles,
	open,
	msg,
	onToggle,
	onRole,
	onPassword,
	onRemove,
}: {
	user: User;
	isMe: boolean;
	roles: Role[];
	open: boolean;
	msg: Msg;
	onToggle: () => void;
	onRole: (role: Role) => Promise<boolean>;
	onPassword: (pw: string) => Promise<boolean>;
	onRemove: () => void;
}) {
	const [password, setPassword] = useState("");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const resetPassword = async () => {
		if (password.length < 8) return setError("At least 8 characters.");
		setError(null);
		setBusy(true);
		if (await onPassword(password)) setPassword("");
		setBusy(false);
	};

	return (
		<Card style={{ marginBottom: space.md }}>
			<Pressable onPress={onToggle} style={styles.head} accessibilityLabel={`${open ? "Close" : "Open"} ${u.username}`}>
				<View style={[styles.avatar, { backgroundColor: watchOnly(u.role) ? colors.textSubtle : colors.primary }]}>
					<Text style={styles.avatarText}>{u.username.slice(0, 2).toUpperCase()}</Text>
				</View>
				<View style={{ flex: 1 }}>
					<Text style={type.subtitle}>
						{u.username}
						{isMe ? <Text style={type.small}> (you)</Text> : null}
					</Text>
					<Text style={type.small}>{u.last_login ? `Last sign-in ${new Date(u.last_login * 1000).toLocaleString()}` : "Never signed in"}</Text>
				</View>
				<Badge label={LABEL[u.role] ?? u.role} tone={watchOnly(u.role) ? "neutral" : "accent"} />
				<Ionicons name={open ? "chevron-up" : "chevron-down"} size={18} color={colors.textSubtle} />
			</Pressable>

			{open ? (
				<View style={styles.body}>
					<Note msg={msg} />
					<Text style={[type.label, { marginBottom: space.sm }]}>Role</Text>
					{isMe || !u.can_manage ? (
						<Text style={type.small}>
							{ROLE_HELP[u.role]} {isMe ? "You can't change your own role." : "Only a super admin can change this account."}
						</Text>
					) : (
						<>
							<Segmented options={roleOptions(roles)} value={u.role} onChange={(r) => r !== u.role && onRole(r)} />
							<Text style={[type.small, { marginTop: space.sm }]}>{ROLE_HELP[u.role]}</Text>
						</>
					)}

					{isMe ? (
						<Text style={[type.small, { marginTop: space.lg }]}>Change your own password in your profile.</Text>
					) : !u.can_manage ? null : (
						<>
							<View style={{ height: space.lg }} />
							<Field
								label="New password"
								icon="key-outline"
								value={password}
								onChangeText={setPassword}
								secureTextEntry
								autoCapitalize="none"
								autoCorrect={false}
								hint="They are signed out on every device and sign in with this."
							/>
							{error ? <Text style={[type.small, { color: colors.danger, marginBottom: space.md }]}>{error}</Text> : null}
							<View style={{ flexDirection: "row", gap: space.sm }}>
								<Button title="Reset" icon="key-outline" variant="secondary" onPress={resetPassword} loading={busy} style={{ flex: 1 }} />
								<Button title="Remove" icon="trash-outline" variant="danger" onPress={onRemove} style={{ flex: 1 }} />
							</View>
						</>
					)}
				</View>
			) : null}
		</Card>
	);
}

const styles = StyleSheet.create({
	note: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: radius.sm, padding: 10, marginBottom: space.md },
	head: { flexDirection: "row", alignItems: "center", gap: space.md },
	avatar: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
	avatarText: { color: "#fff", fontWeight: "800", fontSize: 14 },
	body: { marginTop: space.lg, paddingTop: space.lg, borderTopWidth: 1, borderTopColor: colors.border },
});
