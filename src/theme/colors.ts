export const colors = {
  // Brand
  primary: "#C5F477",
  primaryDark: "#91E51F",

  // Additional brand colors
  lime: "#bdf06e",
  peach: "#fdba74",
  mint: "#a5f3fc",

  // Backgrounds
  background: "#0a0a0c",
  surface: "#171619",
  surfaceElevated: "#202024",

  // Text
  text: "#F7F7F8",
  textSecondary: "#A2A0A7",
  textMuted: "#77767D",

  // Additional text colors
  foreground: "#fafafa",
  muted: "#9e9ea7",
  mutedDark: "#71717a",

  // Accent colors
  accent: "#E4B58C",
  accentGreen: "#D7F879",
  accentOrange: "#F2B477",
  accentBlue: "#A9DDE5",

  // Borders
  border: "#202024",
  borderStrong: "#353439",

  // Card styling
  card: "rgba(255, 255, 255, 0.04)",
  cardBorder: "rgba(255, 255, 255, 0.07)",

  // Feature card backgrounds
  featureGreen: "#292C1D",
  featureOrange: "#30251F",
  featureBlue: "#202C30",

  // Soft brand backgrounds
  limeSoft: "rgba(189, 240, 110, 0.14)",
  limeBorder: "rgba(189, 240, 110, 0.32)",

  // Status colors
  success: "#91E51F",
  successBg: "rgba(134, 239, 172, 0.14)",

  warning: "#F2B477",
  warningBg: "rgba(253, 186, 116, 0.14)",

  error: "#FF6B6B",
  danger: "#fca5a5",
  dangerBg: "rgba(252, 165, 165, 0.14)",
} as const;

export type AppColors = typeof colors;
