import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { api, MissionAction, MissionPlan, MissionWaypoint, Telemetry } from "../services/api";
import { useMission } from "../hooks/useMission";
import { useDrones } from "../context/DroneContext";
import MissionMap, { MissionMapEvent } from "./MissionMap";
import { Badge, Button, Card, confirm, ProgressBar, Row, Section, Segmented, Stepper } from "../ui";
import { colors, radius, space, Tone, tones, type } from "../theme";

// Same defaults as the Pi's mission page.
const DEFAULT_PLAN: MissionPlan = { alt: 10, speed: 3, end: "RTL", waypoints: [] };
const MAX_WAYPOINTS = 40;

type Pos = { lat: number; lon: number };

function distance(a: Pos, b: Pos) {
	const R = 6371000;
	const r = Math.PI / 180;
	const dLat = (b.lat - a.lat) * r;
	const dLon = (b.lon - a.lon) * r;
	const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
	return 2 * R * Math.asin(Math.sqrt(h));
}

function samePlan(a: MissionPlan | null | undefined, b: MissionPlan | null | undefined) {
	if (!a || !b || a.end !== b.end || Math.abs(a.alt - b.alt) > 0.1 || a.waypoints.length !== b.waypoints.length) return false;
	if (b.speed != null && Math.abs(a.speed - b.speed) > 0.05) return false;
	return a.waypoints.every((w, i) => {
		const o = b.waypoints[i];
		return Math.abs(w.lat - o.lat) < 2e-5 && Math.abs(w.lon - o.lon) < 2e-5 && Math.abs(w.alt - o.alt) < 0.1 && Math.abs(w.hold - o.hold) < 0.1;
	});
}

const fmtDist = (m: number) => (m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`);
const fmtTime = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}m ${Math.round(s % 60)}s` : `${Math.round(s)}s`);

type Props = {
	telemetry: Telemetry | undefined;
	serverConnected: boolean;
	onMapTouch: (active: boolean) => void;
};

// Waypoint mission for the drone: plan on the map, upload to the flight controller (via the backend and the
// Pi), then start / hold / resume / RTL / land, with progress and the Pi's pre-start checks.
export default function MissionPanel({ telemetry: t, serverConnected, onMapTouch }: Props) {
	const { state, setState, error: pollError } = useMission();
	const { droneId, drone: selectedDrone } = useDrones();
	const [plan, setPlan] = useState<MissionPlan>(DEFAULT_PLAN);
	const [selected, setSelected] = useState<number | null>(null);
	const [fitKey, setFitKey] = useState(0);
	const [busy, setBusy] = useState<string | null>(null);
	const [status, setStatus] = useState<{ text: string; tone: Tone } | null>(null);
	const loadedOnce = useRef(false);

	const onboard = state?.onboard ?? null;
	const limits = state?.limits ?? null;
	const drone = t?.lat != null && t?.lon != null ? { lat: t.lat, lon: t.lon, heading: t.heading ?? null } : null;

	// Like the Pi page: the first time we see a mission on the drone, start editing from it.
	useEffect(() => {
		if (!loadedOnce.current && onboard && plan.waypoints.length === 0) {
			loadedOnce.current = true;
			setPlan({ ...onboard, speed: onboard.speed ?? DEFAULT_PLAN.speed });
			setFitKey((k) => k + 1);
		}
	}, [onboard]);

	// Zoom to the drone the first time its position comes in.
	const sawDrone = useRef(false);
	useEffect(() => {
		if (drone && !sawDrone.current) {
			sawDrone.current = true;
			setFitKey((k) => k + 1);
		}
	}, [drone?.lat]);

	const dirty = !samePlan(plan, onboard);

	// ---- flight progress (mission items: 0 home, 1 takeoff, 2 speed, 3.. waypoints, then RTL/LAND) ----
	const n = onboard?.waypoints.length ?? 0;
	const seq = t?.wp_current ?? null;
	const inAuto = t?.mode === "AUTO";
	let progress: { text: string; frac: number; target: number | null } | null = null;
	if (inAuto && n && seq != null) {
		if (seq <= 2) progress = { text: "Taking off", frac: 0, target: 0 };
		else if (seq <= 2 + n) progress = { text: `Flying to waypoint ${seq - 2} of ${n}`, frac: (seq - 3) / n, target: seq - 3 };
		else progress = { text: onboard?.end === "LAND" ? "Landing" : "Returning home", frac: 1, target: null };
	}

	// ---- plan checks (the Pi checks the same limits again before accepting an upload) ----
	const issues: string[] = [];
	const maxAlt = limits?.max_alt ?? 30;
	if (!plan.waypoints.length) issues.push("Tap the map to add at least one waypoint.");
	if (plan.waypoints.length > MAX_WAYPOINTS) issues.push(`At most ${MAX_WAYPOINTS} waypoints.`);
	if (!drone) issues.push("Waiting for the drone's GPS position (the Pi needs it to upload).");
	const far = drone && limits ? plan.waypoints.map((w, i) => ({ i, d: distance(drone, w) })).filter((x) => x.d > limits.max_dist) : [];
	if (far.length) issues.push(`Waypoint ${far.map((x) => x.i + 1).join(", ")} ${far.length > 1 ? "are" : "is"} more than ${limits!.max_dist} m from the drone.`);

	const estimate = useMemo(() => {
		if (!plan.waypoints.length) return null;
		const start = drone ?? plan.waypoints[0];
		let d = 0;
		let prev: Pos = start;
		for (const w of plan.waypoints) {
			d += distance(prev, w);
			prev = w;
		}
		if (plan.end === "RTL") d += distance(prev, start);
		const hold = plan.waypoints.reduce((s, w) => s + w.hold, 0);
		return { dist: d, time: d / plan.speed + hold };
	}, [plan, drone?.lat, drone?.lon]);

	// ---- editing ----
	const setWp = (i: number, patch: Partial<MissionWaypoint>) =>
		setPlan((p) => ({ ...p, waypoints: p.waypoints.map((w, j) => (j === i ? { ...w, ...patch } : w)) }));
	const removeWp = (i: number) => {
		setPlan((p) => ({ ...p, waypoints: p.waypoints.filter((_, j) => j !== i) }));
		setSelected(null);
	};

	const onMapEvent = (e: MissionMapEvent) => {
		if (e.type === "touch") return onMapTouch(e.active);
		if (e.type === "select") return setSelected(e.index);
		if (e.type === "move") return setWp(e.index, { lat: e.lat, lon: e.lon });
		if (e.type === "add") {
			if (plan.waypoints.length >= MAX_WAYPOINTS) return setStatus({ text: `At most ${MAX_WAYPOINTS} waypoints.`, tone: "warning" });
			setPlan((p) => ({ ...p, waypoints: [...p.waypoints, { lat: e.lat, lon: e.lon, alt: p.alt, hold: 0 }] }));
			setSelected(plan.waypoints.length);
		}
	};

	// ---- talking to the drone ----
	const run = async (key: string, fn: () => Promise<void>) => {
		setBusy(key);
		setStatus(null);
		try {
			await fn();
		} catch (e: any) {
			setStatus({ text: (e?.message || "Request failed").replace(/^\d+: /, ""), tone: "danger" });
		} finally {
			setBusy(null);
		}
	};

	const upload = () =>
		run("upload", async () => {
			setStatus({ text: "Uploading to the drone…", tone: "info" });
			setState(await api.uploadMission(plan, droneId));
			setSelected(null);
			setStatus({ text: "Uploaded and verified on the drone.", tone: "success" });
		});

	const loadFromDrone = () =>
		run("read", async () => {
			const s = await api.readMission(droneId);
			setState(s);
			if (s.onboard) {
				setPlan({ ...s.onboard, speed: s.onboard.speed ?? plan.speed });
				setSelected(null);
				setFitKey((k) => k + 1);
				setStatus({ text: "Loaded the mission from the drone.", tone: "success" });
			} else {
				setStatus({ text: "The drone's mission wasn't made by this app.", tone: "warning" });
			}
		});

	const send = (action: MissionAction) =>
		run(action, async () => {
			setState(await api.missionCommand(action, droneId));
			setStatus({ text: `Sent: ${action.toUpperCase()}`, tone: "success" });
		});

	const start = () =>
		confirm(
			`Start the mission on ${selectedDrone?.name ?? "the drone"}?`,
			(dirty ? "Your edits are NOT uploaded — the drone will fly the mission stored on it.\n\n" : "") +
				"After this, raise the throttle stick to the middle to take off.",
			"Start",
			() => send("start"),
		);

	// ---- link status ----
	const piOk = !!t?.pi_reachable;
	const linkOk = !!t?.link;
	const linkBadge: { label: string; tone: Tone } = !serverConnected
		? { label: "Server offline", tone: "neutral" }
		: !piOk
			? { label: "Pi unreachable", tone: "danger" }
			: !linkOk
				? { label: "No drone link", tone: "warning" }
				: { label: `${t?.mode ?? "?"}${t?.armed ? " · armed" : " · disarmed"}`, tone: t?.armed ? "danger" : "success" };
	const canCommand = serverConnected && piOk && linkOk && !busy;
	const blockers = (state?.checks ?? []).filter((c) => c.level === "block" && !c.ok);

	return (
		<>
			<Section title={selectedDrone ? `Waypoint mission · ${selectedDrone.name}` : "Waypoint mission"} action={drone || plan.waypoints.length ? "Recenter" : undefined} onAction={() => setFitKey((k) => k + 1)}>
				<Card style={{ padding: 10 }}>
					<MissionMap
						data={{
							draft: plan.waypoints,
							onboard: onboard?.waypoints ?? null,
							drone,
							target: progress?.target ?? null,
							maxDist: limits?.max_dist ?? null,
							selected,
							editable: !busy,
						}}
						fitKey={fitKey}
						onEvent={onMapEvent}
					/>
					<View style={styles.mapFoot}>
						<Legend color={colors.accent} label="Drone" />
						<Legend color={colors.primary} label="Plan" />
						{onboard && dirty ? <Legend color="#6FC7BD" label="On drone" dashed /> : null}
						<Text style={[type.small, { marginLeft: "auto" }]}>Tap to add · drag to move</Text>
					</View>
				</Card>
			</Section>

			{/* ---- plan editor ---- */}
			<Card style={{ marginTop: space.md }}>
				<View style={styles.rowBetween}>
					<Text style={type.subtitle}>Mission plan</Text>
					{!onboard ? (
						<Badge label="Nothing on drone" tone="neutral" />
					) : dirty ? (
						<Badge label="Not uploaded" tone="warning" icon="cloud-upload-outline" />
					) : (
						<Badge label="On drone" tone="success" icon="checkmark" />
					)}
				</View>

				<Row style={{ marginTop: space.md }}>
					<Stepper label="Take-off alt" value={plan.alt} onChange={(alt) => setPlan((p) => ({ ...p, alt }))} min={2} max={maxAlt} unit=" m" />
					<Stepper label="Speed" value={plan.speed} onChange={(speed) => setPlan((p) => ({ ...p, speed }))} min={1} max={10} step={0.5} digits={1} unit=" m/s" />
				</Row>
				<Text style={[styles.label, { marginTop: space.md }]}>At the end</Text>
				<Segmented
					options={[
						{ key: "RTL", label: "Return home (RTL)" },
						{ key: "LAND", label: "Land at last waypoint" },
					]}
					value={plan.end}
					onChange={(end) => setPlan((p) => ({ ...p, end }))}
				/>

				{estimate ? (
					<View style={styles.estimate}>
						<Stat icon="git-commit-outline" label="Waypoints" value={String(plan.waypoints.length)} />
						<Stat icon="resize-outline" label="Distance" value={fmtDist(estimate.dist)} />
						<Stat icon="time-outline" label="Est. flight" value={fmtTime(estimate.time)} />
					</View>
				) : null}

				<View style={{ marginTop: space.md }}>
					{plan.waypoints.length === 0 ? (
						<View style={styles.emptyWp}>
							<Ionicons name="hand-left-outline" size={18} color={colors.textMuted} />
							<Text style={[type.small, { flex: 1 }]}>Tap the map to drop waypoints. They are flown in order, then the drone {plan.end === "RTL" ? "returns home" : "lands"}.</Text>
						</View>
					) : (
						plan.waypoints.map((w, i) => {
							const d = drone ? distance(drone, w) : null;
							const tooFar = d != null && limits != null && d > limits.max_dist;
							const isTarget = !dirty && progress?.target === i;
							return (
								<Pressable key={i} onPress={() => setSelected(selected === i ? null : i)} style={[styles.wp, selected === i && styles.wpSelected]}>
									<View style={styles.wpHead}>
										<View style={[styles.wpNum, isTarget && { backgroundColor: colors.info }, tooFar && { backgroundColor: colors.danger }, selected === i && { backgroundColor: colors.accent }]}>
											<Text style={styles.wpNumText}>{i + 1}</Text>
										</View>
										<View style={{ flex: 1 }}>
											<Text style={[type.body, { fontWeight: "700" }]}>
												Waypoint {i + 1}
												{isTarget ? <Text style={{ color: colors.info }}> · flying here</Text> : null}
											</Text>
											<Text style={type.small} numberOfLines={1}>
												{w.lat.toFixed(6)}, {w.lon.toFixed(6)}
												{d != null ? ` · ${fmtDist(d)} from drone` : ""}
											</Text>
										</View>
										<Pressable onPress={() => removeWp(i)} hitSlop={8} style={styles.wpDelete} accessibilityLabel={`Remove waypoint ${i + 1}`}>
											<Ionicons name="close" size={16} color={colors.danger} />
										</Pressable>
									</View>
									<Row gap={space.sm} style={{ marginTop: space.sm, alignItems: "center" }}>
										<Text style={styles.miniLabel}>Alt</Text>
										<Stepper size="sm" value={w.alt} onChange={(alt) => setWp(i, { alt })} min={2} max={maxAlt} unit=" m" name={`waypoint ${i + 1} altitude`} />
										<Text style={[styles.miniLabel, { marginLeft: 6 }]}>Hold</Text>
										<Stepper size="sm" value={w.hold} onChange={(hold) => setWp(i, { hold })} min={0} max={60} step={5} unit=" s" name={`waypoint ${i + 1} hold time`} />
									</Row>
								</Pressable>
							);
						})
					)}
				</View>

				{plan.waypoints.length ? (
					<Pressable onPress={() => { setPlan((p) => ({ ...p, waypoints: [] })); setSelected(null); }} style={styles.clear} hitSlop={6}>
						<Ionicons name="trash-outline" size={14} color={colors.danger} />
						<Text style={[type.small, { color: colors.danger, fontWeight: "700" }]}>Clear all waypoints</Text>
					</Pressable>
				) : null}

				{issues.length && plan.waypoints.length ? (
					<View style={[styles.note, { backgroundColor: colors.warningSoft }]}>
						<Ionicons name="alert-circle" size={16} color={colors.warning} />
						<View style={{ flex: 1, gap: 2 }}>
							{issues.map((s) => (
								<Text key={s} style={[type.small, { color: colors.text }]}>{s}</Text>
							))}
						</View>
					</View>
				) : null}

				<Row style={{ marginTop: space.lg }}>
					<Button title="Load from drone" icon="cloud-download-outline" variant="outline" size="sm" onPress={loadFromDrone} loading={busy === "read"} disabled={!!busy || !piOk} style={{ flex: 1 }} />
					<Button title="Upload to drone" icon="cloud-upload-outline" size="sm" onPress={upload} loading={busy === "upload"} disabled={!!busy || !piOk || !plan.waypoints.length} style={{ flex: 1 }} />
				</Row>
			</Card>

			{/* ---- flight ---- */}
			<Section title="Flight">
				<Card>
					<View style={styles.rowBetween}>
						<Badge label={linkBadge.label} tone={linkBadge.tone} dot />
						<Text style={type.small}>
							{t?.sats != null ? `${t.sats} sats` : "– sats"} · {t?.alt != null ? `${t.alt.toFixed(1)} m` : "– m"} ·{" "}
							{t?.battery_percent != null ? `${t.battery_percent}%` : t?.voltage != null ? `${t.voltage.toFixed(1)} V` : "– batt"}
						</Text>
					</View>

					{progress ? (
						<View style={{ marginTop: space.md }}>
							<View style={styles.rowBetween}>
								<Text style={[type.body, { fontWeight: "700" }]}>{progress.text}</Text>
								<Text style={[type.small, { fontWeight: "700" }]}>{Math.round(progress.frac * 100)}%</Text>
							</View>
							<View style={{ marginTop: 6 }}>
								<ProgressBar value={progress.frac * 100} tone="info" />
							</View>
						</View>
					) : (
						<Text style={[type.small, { marginTop: space.md }]}>
							{onboard ? `Mission on drone: ${onboard.waypoints.length} waypoint${onboard.waypoints.length === 1 ? "" : "s"}, ends with ${onboard.end}.` : "No mission on the drone yet — upload one first."}
						</Text>
					)}

					<Button
						title={inAuto ? "Mission running" : "Start mission"}
						icon={inAuto ? "airplane" : "play"}
						onPress={start}
						loading={busy === "start"}
						disabled={!canCommand || !onboard || inAuto}
						style={{ marginTop: space.lg }}
					/>
					<View style={styles.cmdGrid}>
						<CmdButton icon="pause" label="Hold" onPress={() => send("hold")} disabled={!canCommand} busy={busy === "hold"} />
						<CmdButton icon="play-forward" label="Resume" onPress={() => send("resume")} disabled={!canCommand || !onboard} busy={busy === "resume"} />
						<CmdButton icon="home" label="RTL" onPress={() => send("rtl")} disabled={!canCommand} busy={busy === "rtl"} tone="warning" />
						<CmdButton icon="arrow-down-circle" label="Land" onPress={() => send("land")} disabled={!canCommand} busy={busy === "land"} tone="danger" />
					</View>
					<View style={styles.rcNote}>
						<Ionicons name="game-controller-outline" size={14} color={colors.textMuted} />
						<Text style={[type.small, { flex: 1 }]}>The pilot arms with the transmitter sticks. Switching mode on the RC always takes back control.</Text>
					</View>

					{status ? (
						<View style={[styles.note, { backgroundColor: tones[status.tone].bg }]}>
							<Ionicons
								name={status.tone === "danger" ? "close-circle" : status.tone === "success" ? "checkmark-circle" : "information-circle"}
								size={16}
								color={tones[status.tone].fg}
							/>
							<Text style={[type.small, { color: colors.text, flex: 1 }]}>{status.text}</Text>
						</View>
					) : null}
					{pollError && !state ? (
						<View style={[styles.note, { backgroundColor: colors.dangerSoft }]}>
							<Ionicons name="cloud-offline-outline" size={16} color={colors.danger} />
							<Text style={[type.small, { color: colors.text, flex: 1 }]}>Mission control unavailable: {pollError}</Text>
						</View>
					) : null}
				</Card>

				{state?.checks?.length ? (
					<Card style={{ marginTop: space.md }}>
						<View style={styles.rowBetween}>
							<Text style={type.subtitle}>Pre-start checks</Text>
							{blockers.length ? <Badge label={`${blockers.length} blocking`} tone="danger" /> : <Badge label="Ready" tone="success" icon="checkmark" />}
						</View>
						<View style={{ marginTop: space.sm }}>
							{state.checks.map((c) => (
								<View key={c.text} style={styles.check}>
									<Ionicons
										name={c.ok ? "checkmark-circle" : c.level === "block" ? "close-circle" : "alert-circle"}
										size={17}
										color={c.ok ? colors.success : c.level === "block" ? colors.danger : colors.warning}
									/>
									<Text style={[type.small, { flex: 1, color: c.ok ? colors.textMuted : colors.text }]}>{c.text}</Text>
								</View>
							))}
						</View>
					</Card>
				) : null}

				{state?.messages?.length ? (
					<Card style={{ marginTop: space.md }}>
						<Text style={type.subtitle}>Drone activity</Text>
						{state.messages
							.slice(-5)
							.reverse()
							.map((m, i) => (
								<View key={`${m.t}-${i}`} style={styles.msg}>
									<Text style={styles.msgTime}>{new Date(m.t * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</Text>
									<Text style={[type.small, { flex: 1, color: colors.text }]}>{m.text}</Text>
								</View>
							))}
					</Card>
				) : null}
			</Section>
		</>
	);
}

function CmdButton({ icon, label, onPress, disabled, busy, tone = "neutral" }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void; disabled?: boolean; busy?: boolean; tone?: Tone }) {
	const t = tones[tone];
	const fg = tone === "neutral" ? colors.text : t.fg;
	return (
		<Pressable
			onPress={onPress}
			disabled={disabled || busy}
			accessibilityRole="button"
			style={({ pressed }) => [styles.cmd, { backgroundColor: tone === "neutral" ? colors.surfaceAlt : t.bg, opacity: disabled ? 0.45 : pressed ? 0.7 : 1 }]}
		>
			<Ionicons name={busy ? "hourglass-outline" : icon} size={20} color={fg} />
			<Text style={[styles.cmdText, { color: fg }]}>{label}</Text>
		</Pressable>
	);
}

function Stat({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
	return (
		<View style={{ flex: 1, alignItems: "center", gap: 2 }}>
			<Ionicons name={icon} size={15} color={colors.primaryLight} />
			<Text style={[type.body, { fontWeight: "800" }]}>{value}</Text>
			<Text style={[type.small, { fontSize: 11 }]}>{label}</Text>
		</View>
	);
}

function Legend({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
	return (
		<View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
			<View style={[{ width: 14, height: 4, borderRadius: 2, backgroundColor: color }, dashed && { backgroundColor: "transparent", borderWidth: 1.5, borderColor: color, borderStyle: "dashed", height: 0 }]} />
			<Text style={[type.small, { fontSize: 11, fontWeight: "600", color: colors.text }]}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
	label: { ...type.label, color: colors.text, marginBottom: 8 },
	miniLabel: { fontSize: 11, fontWeight: "700", color: colors.textMuted },
	mapFoot: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 12, rowGap: 4, paddingHorizontal: 6, paddingTop: 10, paddingBottom: 2 },
	estimate: {
		flexDirection: "row",
		marginTop: space.lg,
		backgroundColor: colors.surfaceAlt,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: radius.md,
		paddingVertical: 12,
	},
	emptyWp: {
		flexDirection: "row",
		alignItems: "center",
		gap: 10,
		borderWidth: 1.5,
		borderStyle: "dashed",
		borderColor: colors.borderStrong,
		borderRadius: radius.md,
		padding: 14,
	},
	wp: {
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.md,
		padding: 12,
		marginBottom: 8,
		backgroundColor: colors.surface,
	},
	wpSelected: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
	wpHead: { flexDirection: "row", alignItems: "center", gap: 10 },
	wpNum: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
	wpNumText: { color: "#fff", fontSize: 12, fontWeight: "800" },
	wpDelete: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.dangerSoft, alignItems: "center", justifyContent: "center" },
	clear: { flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", marginTop: 4 },
	note: { flexDirection: "row", alignItems: "flex-start", gap: 8, borderRadius: 12, padding: 12, marginTop: space.md },
	cmdGrid: { flexDirection: "row", gap: 8, marginTop: space.sm },
	cmd: { flex: 1, alignItems: "center", justifyContent: "center", gap: 4, borderRadius: radius.md, paddingVertical: 12 },
	cmdText: { fontSize: 12, fontWeight: "700" },
	rcNote: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: space.md },
	check: { flexDirection: "row", alignItems: "flex-start", gap: 8, paddingVertical: 6 },
	msg: { flexDirection: "row", gap: 10, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border },
	msgTime: { fontSize: 11, color: colors.textSubtle, fontVariant: ["tabular-nums"], width: 64 },
});
