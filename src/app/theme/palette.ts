import { alpha } from "@mui/material/styles";

import type { ColorMode } from "./types";

const createGradient = (color1: string, color2: string) =>
  `linear-gradient(to bottom, ${color1}, ${color2})`;
const createHorizontalGradient = (
  color1: string,
  color2: string,
  color3: string,
) => `linear-gradient(to left, ${color1}, ${color2}, ${color3})`;

const GREY = {
  0: "#FFFFFF",
  50: "#F4F5F7",
  100: "#EBECF0",
  200: "#DFE1E6",
  300: "#C1C7D0",
  400: "#97A0AF",
  500: "#7A869A",
  600: "#6B778C",
  700: "#5E6C84",
  800: "#42526E",
  900: "#172B4D",
  500_8: alpha("#7A869A", 0.08),
  500_12: alpha("#7A869A", 0.12),
  500_16: alpha("#7A869A", 0.16),
  500_24: alpha("#7A869A", 0.24),
  500_32: alpha("#7A869A", 0.32),
  500_48: alpha("#7A869A", 0.48),
  500_56: alpha("#7A869A", 0.56),
  500_80: alpha("#7A869A", 0.8),
};

const brandTokens = (mode: ColorMode) => ({
  primary: {
    lighter: mode === "light" ? "#DEEBFF" : "#1D3B6B",
    light: mode === "light" ? "#DEEBFF" : "#1D3B6B",
    main: mode === "light" ? "#0052CC" : "#388BFF",
    dark: mode === "light" ? "#0747A6" : "#0052CC",
    darker: mode === "light" ? "#0747A6" : "#0052CC",
    contrastText: "#FFFFFF",
  },
  secondary: {
    lighter: mode === "light" ? "#EAE6FF" : "#2A1F4D",
    light: mode === "light" ? "#EAE6FF" : "#2A1F4D",
    main: mode === "light" ? "#6554C0" : "#8777D9",
    dark: mode === "light" ? "#5243AA" : "#9F8FEF",
    darker: mode === "light" ? "#5243AA" : "#9F8FEF",
    contrastText: mode === "light" ? "#FFFFFF" : "#080A0E",
  },
  success: {
    lighter: mode === "light" ? "#E3FCEF" : "#103F29",
    light: mode === "light" ? "#E3FCEF" : "#103F29",
    main: mode === "light" ? "#36B37E" : "#4ECD8F",
    dark: mode === "light" ? "#006644" : "#299764",
    darker: mode === "light" ? "#006644" : "#299764",
    contrastText: mode === "light" ? "#006644" : "#FFFFFF",
  },
  warning: {
    lighter: mode === "light" ? "#FFFAE6" : "#3F3100",
    light: mode === "light" ? "#FFFAE6" : "#3F3100",
    main: mode === "light" ? "#FFAB00" : "#FFC400",
    dark: mode === "light" ? "#FF8B00" : "#FF9900",
    darker: mode === "light" ? "#FF8B00" : "#FF9900",
    contrastText: "#172B4D",
  },
  error: {
    lighter: mode === "light" ? "#FFEBE6" : "#41160C",
    light: mode === "light" ? "#FFEBE6" : "#41160C",
    main: mode === "light" ? "#FF5630" : "#FF7452",
    dark: mode === "light" ? "#BF2600" : "#DE350B",
    darker: mode === "light" ? "#BF2600" : "#DE350B",
    contrastText: "#FFFFFF",
  },
  info: {
    lighter: mode === "light" ? "#E6FCFF" : "#0C343D",
    light: mode === "light" ? "#E6FCFF" : "#0C343D",
    main: mode === "light" ? "#00B8D9" : "#00E5FF",
    dark: mode === "light" ? "#008DA6" : "#00B8D9",
    darker: mode === "light" ? "#008DA6" : "#00B8D9",
    contrastText: "#FFFFFF",
  },
});

const CHART_COLORS = {
  violet: ["#826AF9", "#9E86FF", "#D0AEFF", "#F7D2FF"],
  blue: ["#2D99FF", "#83CFFF", "#A5F3FF", "#CCFAFF"],
  green: ["#2CD9C5", "#60F1C8", "#A4F7CC", "#C0F2DC"],
  yellow: ["#FFE700", "#FFEF5A", "#FFF7AE", "#FFF3D6"],
  red: ["#FF6C40", "#FF8F6D", "#FFBD98", "#FFF2D4"],
};

const buildPalette = (mode: ColorMode) => {
  const isDark = mode === "dark";
  const brand = brandTokens(mode);
  return {
    mode,
    common: { black: "#000000", white: "#FFFFFF" },
    ...brand,
    grey: GREY,
    gradients: {
      primary: createGradient(brand.primary.light, brand.primary.main),
      info: createGradient(brand.info.light, brand.info.main),
      success: createGradient(brand.success.light, brand.success.main),
      warning: createGradient(brand.warning.light, brand.warning.main),
      error: createGradient(brand.error.light, brand.error.main),
      primaryButton: createHorizontalGradient(
        brand.primary.light,
        brand.primary.main,
        brand.primary.dark,
      ),
    },
    chart: CHART_COLORS,
    purple: { dark: "#5243AA", darker: "#403294", lighter: "#EAE6FF" },
    positive: { main: brand.success.main },
    negative: { main: brand.error.main },
    background: {
      default: isDark ? "#07101F" : "#EDF3FF",
      paper: isDark ? "rgba(15,23,42,.72)" : "rgba(255,255,255,.68)",
      content: isDark ? "#090D15" : "#F5F7FB",
      sidebar: isDark ? "rgba(7,16,31,.76)" : "rgba(246,249,255,.70)",
      neutral: isDark ? GREY[500_16] : GREY[200],
      subtle: isDark ? "rgba(0,0,0,0.20)" : GREY[50],
      overlay: "rgba(0,0,0,0.40)",
      raised: isDark ? "#1B2330" : "#F1F3F7",
      inset: isDark ? "#0E131A" : "#EDEFF3",
      glass: isDark ? "rgba(15,23,42,0.54)" : "rgba(255,255,255,0.52)",
      glassLight: isDark ? "rgba(16,22,31,0.55)" : "rgba(255,255,255,0.60)",
      glassMedium: isDark ? "rgba(11,17,28,0.65)" : "rgba(255,255,255,0.70)",
      glassHeavy: isDark ? "rgba(15,23,42,0.78)" : "rgba(255,255,255,0.76)",
      input: isDark ? "rgba(15,23,42,.48)" : "rgba(255,255,255,.48)",
      inputFocused: isDark ? "rgba(15,23,42,.78)" : "rgba(255,255,255,.82)",
      gradient: isDark
        ? "linear-gradient(135deg, #1E3A8A, #0A1224, #040810)"
        : "linear-gradient(135deg, #1D4ED8, #1E40AF, #0F172A)",
    },
    text: {
      primary: isDark ? "#DFE1E6" : "#172B4D",
      secondary: isDark ? "#8A99AD" : "#5E6C84",
      disabled: isDark ? "#5E6C84" : "#A5B1C2",
    },
    divider: isDark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.09)",
    action: {
      active: brand.primary.main,
      hover: isDark ? "rgba(255,255,255,0.08)" : "rgba(9,30,66,0.08)",
      selected: isDark ? "rgba(255,255,255,0.16)" : "rgba(9,30,66,0.16)",
      disabled: GREY[500_80],
      disabledBackground: GREY[500_24],
      focus: GREY[500_24],
      hoverOpacity: 0.08,
      disabledOpacity: 0.48,
    },
  };
};

export const palette = {
  light: buildPalette("light"),
  dark: buildPalette("dark"),
};
