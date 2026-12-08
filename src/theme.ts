// CacaoGuard design tokens: one palette, spacing scale, radii, type scale and shadows for every screen.
import { Platform, ViewStyle } from "react-native";

export const colors = {
	// brand
	primary: "#1F4D3A", // deep cacao-leaf green
	primaryDark: "#143326",
	primaryLight: "#3E7A5E",
	primarySoft: "#E4EFE7",
	accent: "#B46A3C", // cacao pod
	accentSoft: "#F6E9DD",

	// surfaces
	bg: "#F3F5F0",
	surface: "#FFFFFF",
	surfaceAlt: "#F7F8F4",
	border: "#E2E8E0",
	borderStrong: "#CFD9CF",

	// text
	text: "#14281F",
	textMuted: "#5E6E66",
	textSubtle: "#8C9A92",
	textOnDark: "#FFFFFF",
	textOnDarkMuted: "#B9CBBF",

	// status
	success: "#3F8A5A",
	successSoft: "#E3F1E7",
	warning: "#B7791F",
	warningSoft: "#FBF0D9",
	danger: "#C8553D",
	dangerSoft: "#FBE6E0",
	info: "#2D7B74",
	infoSoft: "#DFF0EE",
};

export type Tone = "success" | "warning" | "danger" | "info" | "neutral" | "accent" | "primary";

export const tones: Record<Tone, { fg: string; bg: string }> = {
	success: { fg: colors.success, bg: colors.successSoft },
	warning: { fg: colors.warning, bg: colors.warningSoft },
	danger: { fg: colors.danger, bg: colors.dangerSoft },
	info: { fg: colors.info, bg: colors.infoSoft },
	neutral: { fg: colors.textMuted, bg: colors.surfaceAlt },
	accent: { fg: colors.accent, bg: colors.accentSoft },
	primary: { fg: colors.primary, bg: colors.primarySoft },
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 };

export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 };

export const type = {
	display: { fontSize: 28, fontWeight: "800" as const, letterSpacing: -0.5, color: colors.text },
	title: { fontSize: 18, fontWeight: "700" as const, color: colors.text },
	subtitle: { fontSize: 15, fontWeight: "700" as const, color: colors.text },
	body: { fontSize: 14, color: colors.text, lineHeight: 20 },
	small: { fontSize: 12, color: colors.textMuted, lineHeight: 17 },
	label: { fontSize: 12, fontWeight: "600" as const, color: colors.textMuted },
	overline: { fontSize: 11, fontWeight: "700" as const, letterSpacing: 0.8, color: colors.textMuted, textTransform: "uppercase" as const },
	stat: { fontSize: 26, fontWeight: "800" as const, letterSpacing: -0.5, color: colors.text },
};

export const shadow = {
	card: Platform.select<ViewStyle>({
		web: { boxShadow: "0 1px 2px rgba(20,40,31,0.05), 0 4px 16px rgba(20,40,31,0.05)" } as ViewStyle,
		default: {
			shadowColor: "#14281F",
			shadowOpacity: 0.06,
			shadowRadius: 12,
			shadowOffset: { width: 0, height: 4 },
			elevation: 2,
		},
	}),
	floating: Platform.select<ViewStyle>({
		web: { boxShadow: "0 10px 30px rgba(20,40,31,0.25)" } as ViewStyle,
		default: {
			shadowColor: "#000",
			shadowOpacity: 0.22,
			shadowRadius: 18,
			shadowOffset: { width: 0, height: 8 },
			elevation: 12,
		},
	}),
};

// Room left under scrolling content so the floating tab bar never covers it.
export const TAB_BAR_SPACE = 120;
