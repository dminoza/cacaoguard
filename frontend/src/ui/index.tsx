// Shared building blocks so every screen looks and behaves the same.
import React, { ReactNode, useState } from "react";
import {
	ActivityIndicator,
	Alert,
	Platform,
	Pressable,
	RefreshControlProps,
	ScrollView,
	StyleProp,
	StyleSheet,
	Switch,
	Text,
	TextInput,
	TextInputProps,
	View,
	ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, shadow, space, TAB_BAR_SPACE, Tone, tones, type } from "../theme";

export type IconName = keyof typeof Ionicons.glyphMap;

// ---------- feedback ----------

export function notify(title: string, message: string) {
	if (Platform.OS === "web") window.alert(`${title}\n\n${message}`);
	else Alert.alert(title, message);
}

export function confirm(title: string, message: string, actionLabel: string, onConfirm: () => void) {
	if (Platform.OS === "web") {
		if (window.confirm(`${title}\n\n${message}`)) onConfirm();
	} else {
		Alert.alert(title, message, [
			{ text: "Cancel", style: "cancel" },
			{ text: actionLabel, style: "destructive", onPress: onConfirm },
		]);
	}
}

// ---------- layout ----------

type ScreenProps = {
	children: ReactNode;
	// leave room for the floating tab bar (screens inside the tab navigator)
	tabs?: boolean;
	refreshControl?: React.ReactElement<RefreshControlProps>;
	contentStyle?: StyleProp<ViewStyle>;
	scrollEnabled?: boolean;
};

export function Screen({ children, tabs = true, refreshControl, contentStyle, scrollEnabled = true }: ScreenProps) {
	return (
		<SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
			<ScrollView
				style={styles.screen}
				contentContainerStyle={[styles.screenContent, { paddingBottom: tabs ? TAB_BAR_SPACE : 40 }, contentStyle]}
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
				refreshControl={refreshControl}
				scrollEnabled={scrollEnabled}
			>
				<View style={styles.screenInner}>{children}</View>
			</ScrollView>
		</SafeAreaView>
	);
}

type HeaderProps = {
	title: string;
	subtitle?: string;
	eyebrow?: string;
	eyebrowIcon?: IconName;
	onBack?: () => void;
	right?: ReactNode;
};

// Page header: optional location eyebrow, big title, subtitle, and a slot on the right.
export function Header({ title, subtitle, eyebrow = "Initao, Misamis Oriental", eyebrowIcon = "location", onBack, right }: HeaderProps) {
	return (
		<View style={styles.header}>
			<View style={styles.headerTop}>
				{onBack ? (
					<IconButton icon="chevron-back" onPress={onBack} label="Go back" />
				) : eyebrow ? (
					<View style={styles.eyebrow}>
						<Ionicons name={eyebrowIcon} size={13} color={colors.accent} />
						<Text style={styles.eyebrowText}>{eyebrow}</Text>
					</View>
				) : (
					<View />
				)}
				{right}
			</View>
			<Text style={type.display}>{title}</Text>
			{subtitle ? <Text style={[type.small, { fontSize: 14, marginTop: 4, lineHeight: 20 }]}>{subtitle}</Text> : null}
		</View>
	);
}

export function IconButton({
	icon,
	onPress,
	label,
	tone = "neutral",
	badge,
}: {
	icon: IconName;
	onPress?: () => void;
	label: string;
	tone?: Tone;
	badge?: boolean;
}) {
	const t = tones[tone];
	return (
		<Pressable
			onPress={onPress}
			accessibilityRole="button"
			accessibilityLabel={label}
			hitSlop={8}
			style={({ pressed }) => [styles.iconButton, { opacity: pressed ? 0.6 : 1 }]}
		>
			<Ionicons name={icon} size={20} color={tone === "neutral" ? colors.text : t.fg} />
			{badge ? <View style={styles.iconBadge} /> : null}
		</Pressable>
	);
}

export function Avatar({ initials, size = 40, tone = "primary" }: { initials: string; size?: number; tone?: Tone }) {
	const t = tones[tone];
	return (
		<View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: t.bg, alignItems: "center", justifyContent: "center" }}>
			<Text style={{ color: t.fg, fontWeight: "800", fontSize: size * 0.36 }}>{initials}</Text>
		</View>
	);
}

// ---------- containers ----------

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
	if (onPress) {
		return (
			<Pressable onPress={onPress} style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.85 }]}>
				{children}
			</Pressable>
		);
	}
	return <View style={[styles.card, style]}>{children}</View>;
}

export function Section({
	title,
	action,
	onAction,
	children,
	style,
}: {
	title: string;
	action?: string;
	onAction?: () => void;
	children: ReactNode;
	style?: StyleProp<ViewStyle>;
}) {
	return (
		<View style={[{ marginTop: space.xxl }, style]}>
			<View style={styles.sectionHead}>
				<Text style={type.title}>{title}</Text>
				{action ? (
					<Pressable onPress={onAction} hitSlop={8}>
						<Text style={styles.sectionAction}>{action}</Text>
					</Pressable>
				) : null}
			</View>
			{children}
		</View>
	);
}

export function Row({ children, gap = space.md, style }: { children: ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
	return <View style={[{ flexDirection: "row", gap }, style]}>{children}</View>;
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
	return <View style={[styles.divider, style]} />;
}

// ---------- data display ----------

export function StatCard({
	label,
	value,
	caption,
	icon,
	tone = "primary",
	highlight = false,
}: {
	label: string;
	value: string;
	caption?: string;
	icon: IconName;
	tone?: Tone;
	highlight?: boolean;
}) {
	const t = tones[tone];
	const body = (
		<>
			<View style={styles.statTop}>
				<Text style={[type.label, highlight && { color: colors.textOnDarkMuted }]}>{label}</Text>
				<View style={[styles.statIcon, { backgroundColor: highlight ? "rgba(255,255,255,0.14)" : t.bg }]}>
					<Ionicons name={icon} size={15} color={highlight ? "#fff" : t.fg} />
				</View>
			</View>
			<Text style={[type.stat, { color: highlight ? "#fff" : tone === "danger" ? t.fg : colors.text }]}>{value}</Text>
			{caption ? (
				<Text style={[type.small, { marginTop: 2 }, highlight && { color: colors.textOnDarkMuted }]} numberOfLines={1}>
					{caption}
				</Text>
			) : null}
		</>
	);
	if (highlight) {
		return (
			<LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.stat, { borderWidth: 0 }]}>
				{body}
			</LinearGradient>
		);
	}
	return <View style={styles.stat}>{body}</View>;
}

export function Badge({ label, tone = "neutral", icon, dot }: { label: string; tone?: Tone; icon?: IconName; dot?: boolean }) {
	const t = tones[tone];
	return (
		<View style={[styles.badge, { backgroundColor: t.bg }]}>
			{dot ? <View style={[styles.badgeDot, { backgroundColor: t.fg }]} /> : null}
			{icon ? <Ionicons name={icon} size={12} color={t.fg} /> : null}
			<Text style={[styles.badgeText, { color: t.fg }]}>{label}</Text>
		</View>
	);
}

export function ProgressBar({ value, tone, height = 8 }: { value: number; tone?: Tone; height?: number }) {
	const v = Math.max(0, Math.min(100, value));
	const fg = tones[tone ?? healthTone(v)].fg;
	return (
		<View style={{ height, borderRadius: height / 2, backgroundColor: colors.surfaceAlt, overflow: "hidden", borderWidth: 1, borderColor: colors.border }}>
			<View style={{ width: `${v}%`, height: "100%", borderRadius: height / 2, backgroundColor: fg }} />
		</View>
	);
}

// Health score → colour: green when good, amber when watch, red when bad.
export function healthTone(pct: number): Tone {
	return pct >= 75 ? "success" : pct >= 50 ? "warning" : "danger";
}

export function KeyValue({ label, value, children, last }: { label: string; value?: string; children?: ReactNode; last?: boolean }) {
	return (
		<View style={[styles.kv, last && { borderBottomWidth: 0 }]}>
			<Text style={[type.body, { color: colors.textMuted }]}>{label}</Text>
			{children ?? <Text style={[type.body, { fontWeight: "700" }]}>{value}</Text>}
		</View>
	);
}

export function EmptyState({ icon, title, message }: { icon: IconName; title: string; message?: string }) {
	return (
		<View style={styles.empty}>
			<View style={styles.emptyIcon}>
				<Ionicons name={icon} size={24} color={colors.textMuted} />
			</View>
			<Text style={type.subtitle}>{title}</Text>
			{message ? <Text style={[type.small, { textAlign: "center" }]}>{message}</Text> : null}
		</View>
	);
}

// ---------- controls ----------

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

export function Button({
	title,
	onPress,
	variant = "primary",
	icon,
	loading,
	disabled,
	size = "md",
	style,
}: {
	title: string;
	onPress?: () => void;
	variant?: ButtonVariant;
	icon?: IconName;
	loading?: boolean;
	disabled?: boolean;
	size?: "sm" | "md";
	style?: StyleProp<ViewStyle>;
}) {
	const v = buttonVariants[variant];
	const inner = (
		<>
			{loading ? (
				<ActivityIndicator color={v.fg} />
			) : (
				<>
					{icon ? <Ionicons name={icon} size={size === "sm" ? 15 : 18} color={v.fg} /> : null}
					<Text style={[styles.buttonText, { color: v.fg }, size === "sm" && { fontSize: 13 }]}>{title}</Text>
				</>
			)}
		</>
	);
	const pad = size === "sm" ? styles.buttonSm : styles.buttonMd;
	return (
		<Pressable
			onPress={onPress}
			disabled={disabled || loading}
			accessibilityRole="button"
			style={({ pressed }) => [{ opacity: disabled ? 0.5 : pressed ? 0.85 : 1, borderRadius: radius.md }, style]}
		>
			{variant === "primary" ? (
				<LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.button, pad]}>
					{inner}
				</LinearGradient>
			) : (
				<View style={[styles.button, pad, { backgroundColor: v.bg, borderColor: v.border, borderWidth: v.border ? 1 : 0 }]}>{inner}</View>
			)}
		</Pressable>
	);
}

const buttonVariants: Record<ButtonVariant, { fg: string; bg: string; border?: string }> = {
	primary: { fg: "#fff", bg: colors.primary },
	secondary: { fg: colors.primary, bg: colors.primarySoft },
	outline: { fg: colors.text, bg: colors.surface, border: colors.borderStrong },
	ghost: { fg: colors.primary, bg: "transparent" },
	danger: { fg: colors.danger, bg: colors.dangerSoft },
};

type FieldProps = TextInputProps & { label?: string; icon?: IconName; right?: ReactNode; hint?: string };

export function Field({ label, icon, right, hint, style, multiline, ...input }: FieldProps) {
	const [focused, setFocused] = useState(false);
	return (
		<View style={{ marginBottom: space.lg }}>
			{label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
			<View style={[styles.field, focused && styles.fieldFocused, multiline && { alignItems: "flex-start" }]}>
				{icon ? <Ionicons name={icon} size={18} color={focused ? colors.primary : colors.textSubtle} style={multiline ? { marginTop: 14 } : undefined} /> : null}
				<TextInput
					placeholderTextColor={colors.textSubtle}
					{...input}
					multiline={multiline}
					onFocus={(e) => {
						setFocused(true);
						input.onFocus?.(e);
					}}
					onBlur={(e) => {
						setFocused(false);
						input.onBlur?.(e);
					}}
					style={[styles.input, multiline && { minHeight: 88, textAlignVertical: "top" }, style]}
				/>
				{right}
			</View>
			{hint ? <Text style={[type.small, { marginTop: 6 }]}>{hint}</Text> : null}
		</View>
	);
}

// Read-only field that looks like an input (pre-filled values, pickers that are not wired yet).
export function SelectField({ label, value, icon = "chevron-down", onPress }: { label?: string; value: string; icon?: IconName; onPress?: () => void }) {
	return (
		<View style={{ marginBottom: space.lg }}>
			{label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
			<Pressable onPress={onPress} style={styles.field}>
				<Text style={[type.body, { flex: 1 }]}>{value}</Text>
				<Ionicons name={icon} size={18} color={colors.textSubtle} />
			</Pressable>
		</View>
	);
}

export function Segmented<T extends string>({
	options,
	value,
	onChange,
	style,
}: {
	options: { key: NoInfer<T>; label: string }[];
	value: T;
	onChange: (v: NoInfer<T>) => void;
	style?: StyleProp<ViewStyle>;
}) {
	return (
		<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[{ gap: space.sm }, style]}>
			{options.map((o) => {
				const active = o.key === value;
				return (
					<Pressable key={o.key} onPress={() => onChange(o.key)} style={[styles.chip, active && styles.chipActive]}>
						<Text style={[styles.chipText, active && { color: "#fff" }]}>{o.label}</Text>
					</Pressable>
				);
			})}
		</ScrollView>
	);
}

// Compact − value + control for numbers like altitude or hold time.
export function Stepper({
	value,
	onChange,
	step = 1,
	min = -Infinity,
	max = Infinity,
	unit = "",
	digits = 0,
	label,
	size = "md",
	name,
}: {
	value: number;
	onChange: (v: number) => void;
	step?: number;
	min?: number;
	max?: number;
	unit?: string;
	digits?: number;
	label?: string;
	size?: "sm" | "md";
	name?: string; // screen-reader name when there is no visible label
}) {
	const a11y = label ?? name ?? "";
	const set = (v: number) => onChange(Math.min(max, Math.max(min, Math.round(v / step) * step)));
	const sm = size === "sm";
	return (
		<View style={{ flex: sm ? undefined : 1 }}>
			{label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
			<View style={[styles.stepper, sm && { height: 34, borderRadius: 10 }]}>
				<Pressable onPress={() => set(value - step)} disabled={value <= min} hitSlop={6} style={[styles.stepBtn, sm && { width: 28 }, value <= min && { opacity: 0.35 }]} accessibilityLabel={`Decrease ${a11y}`}>
					<Ionicons name="remove" size={sm ? 14 : 18} color={colors.primary} />
				</Pressable>
				<Text style={[styles.stepValue, sm && { fontSize: 12, minWidth: 40 }]} numberOfLines={1}>
					{value.toFixed(digits)}
					{unit}
				</Text>
				<Pressable onPress={() => set(value + step)} disabled={value >= max} hitSlop={6} style={[styles.stepBtn, sm && { width: 28 }, value >= max && { opacity: 0.35 }]} accessibilityLabel={`Increase ${a11y}`}>
					<Ionicons name="add" size={sm ? 14 : 18} color={colors.primary} />
				</Pressable>
			</View>
		</View>
	);
}

export function ToggleRow({
	title,
	description,
	value,
	onChange,
	icon,
	last,
}: {
	title: string;
	description?: string;
	value: boolean;
	onChange: (v: boolean) => void;
	icon?: IconName;
	last?: boolean;
}) {
	return (
		<View style={[styles.toggleRow, last && { borderBottomWidth: 0 }]}>
			{icon ? (
				<View style={[styles.statIcon, { backgroundColor: colors.primarySoft, width: 34, height: 34, borderRadius: 10 }]}>
					<Ionicons name={icon} size={17} color={colors.primary} />
				</View>
			) : null}
			<View style={{ flex: 1 }}>
				<Text style={[type.body, { fontWeight: "600" }]}>{title}</Text>
				{description ? <Text style={type.small}>{description}</Text> : null}
			</View>
			<Switch
				value={value}
				onValueChange={onChange}
				trackColor={{ false: colors.borderStrong, true: colors.primaryLight }}
				thumbColor="#fff"
				{...(Platform.OS === "web" ? ({ activeThumbColor: "#fff" } as any) : {})}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, backgroundColor: colors.bg },
	screenContent: { flexGrow: 1, alignItems: "center" },
	// keep a phone-width column on web/tablets
	screenInner: { width: "100%", maxWidth: 640, paddingHorizontal: space.xl },
	header: { paddingTop: space.md, paddingBottom: space.sm },
	headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: space.lg, minHeight: 40 },
	eyebrow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 4,
		backgroundColor: colors.surface,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: radius.pill,
		paddingHorizontal: 10,
		paddingVertical: 6,
	},
	eyebrowText: { color: colors.text, fontSize: 12, fontWeight: "600" },
	iconButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: colors.surface,
		borderColor: colors.border,
		borderWidth: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	iconBadge: {
		position: "absolute",
		top: 9,
		right: 10,
		width: 8,
		height: 8,
		borderRadius: 4,
		backgroundColor: colors.danger,
		borderWidth: 1.5,
		borderColor: colors.surface,
	},
	card: {
		backgroundColor: colors.surface,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: radius.lg,
		padding: space.lg,
		...shadow.card,
	},
	sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: space.md },
	sectionAction: { color: colors.primaryLight, fontSize: 13, fontWeight: "700" },
	divider: { height: 1, backgroundColor: colors.border, marginVertical: space.md },
	stat: {
		flex: 1,
		backgroundColor: colors.surface,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: radius.lg,
		padding: space.lg,
		...shadow.card,
	},
	statTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: space.sm },
	statIcon: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" },
	badge: {
		flexDirection: "row",
		alignItems: "center",
		alignSelf: "flex-start",
		gap: 4,
		borderRadius: radius.pill,
		paddingHorizontal: 10,
		paddingVertical: 4,
	},
	badgeDot: { width: 6, height: 6, borderRadius: 3 },
	badgeText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.2 },
	kv: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: space.md,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
	empty: { alignItems: "center", gap: space.sm, paddingVertical: 32, paddingHorizontal: space.xl },
	emptyIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.surfaceAlt, alignItems: "center", justifyContent: "center", marginBottom: 4 },
	button: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: space.sm, borderRadius: radius.md },
	buttonMd: { paddingVertical: 15, paddingHorizontal: space.xl },
	buttonSm: { paddingVertical: 9, paddingHorizontal: 14 },
	buttonText: { fontSize: 15, fontWeight: "700" },
	fieldLabel: { ...type.label, color: colors.text, marginBottom: 6 },
	field: {
		flexDirection: "row",
		alignItems: "center",
		gap: 10,
		backgroundColor: colors.surfaceAlt,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: radius.md,
		paddingHorizontal: 14,
		minHeight: 50,
	},
	fieldFocused: { borderColor: colors.primaryLight, backgroundColor: colors.surface },
	input: {
		flex: 1,
		color: colors.text,
		fontSize: 15,
		paddingVertical: 13,
		...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
	},
	chip: {
		borderWidth: 1,
		borderColor: colors.border,
		backgroundColor: colors.surface,
		borderRadius: radius.pill,
		paddingHorizontal: 14,
		paddingVertical: 8,
	},
	chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
	chipText: { color: colors.text, fontSize: 13, fontWeight: "600" },
	stepper: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		height: 46,
		backgroundColor: colors.surfaceAlt,
		borderColor: colors.border,
		borderWidth: 1,
		borderRadius: radius.md,
	},
	stepBtn: { width: 40, height: "100%", alignItems: "center", justifyContent: "center" },
	stepValue: { color: colors.text, fontSize: 15, fontWeight: "700", textAlign: "center", minWidth: 50 },
	toggleRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: space.md,
		paddingVertical: space.md,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
});
