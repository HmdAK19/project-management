import { alpha } from "@mui/material/styles";
import type { ColorMode } from "./types";

const createGradient = (color1: string, color2: string) => {
  return `linear-gradient(to bottom, ${color1}, ${color2})`;
};
const createHorizontalGradient = (
  color1: string,
  color2: string,
  color3: string
) => {
  return `linear-gradient(to left, ${color1}, ${color2}, ${color3})`;
};

// SETUP COLORS
const PRIMARY = {
  lighter: "#3a98ef",
  light: "#246CF9",
  main: "#1E68F6",
  dark: "#0047D0",
  darker: "#0f63b1",
};
const SECONDARY = {
  lighter: "#F27F16",
  light: "#F27F16",
  main: "#F27F16",
  dark: "#F27F16",
  darker: "#F27F16",
};
const INFO = {
  lighter: "#D0F2FF",
  light: "#74CAFF",
  main: "#1890FF",
  dark: "#0C53B7",
  darker: "#04297A",
};
const SUCCESS = {
  lighter: "#E9FCD4",
  light: "#AAF27F",
  main: "#11CABE",
  dark: "#2EBC96",
  darker: "#08660D",
};
const WARNING = {
  lighter: "#FFF7CD",
  light: "#FFE16A",
  main: "#FFC107",
  dark: "#B78103",
  darker: "#7A4F01",
};
const ERROR = {
  lighter: "#FFE7D9",
  light: "#FFA48D",
  main: "#FF4842",
  dark: "#B72136",
  darker: "#7A0C2E",
};

const GREY = {
  0: "#FFFFFF",
  100: "#E5E6ED",
  200: "#E5E6ED",
  300: "#A5ADCF",
  400: "#5D6588",
  500: "#5D6588",
  600: "#34384C",
  700: "#34384C",
  800: "#1E1F25",
  900: "#1E1F25",
  500_8: alpha("#919EAB", 0.08),
  500_12: alpha("#919EAB", 0.12),
  500_16: alpha("#919EAB", 0.16),
  500_24: alpha("#919EAB", 0.24),
  500_32: alpha("#919EAB", 0.32),
  500_48: alpha("#919EAB", 0.48),
  500_56: alpha("#919EAB", 0.56),
  500_80: alpha("#919EAB", 0.8),
};

const GRADIENTS = {
  primary: createGradient(PRIMARY.light, PRIMARY.main),
  info: createGradient(INFO.light, INFO.main),
  success: createGradient(SUCCESS.light, SUCCESS.main),
  warning: createGradient(WARNING.light, WARNING.main),
  error: createGradient(ERROR.light, ERROR.main),
  primaryButton: createHorizontalGradient(
    PRIMARY.light,
    PRIMARY.main,
    PRIMARY.dark
  ),
};

const CHART_COLORS = {
  violet: ["#826AF9", "#9E86FF", "#D0AEFF", "#F7D2FF"],
  blue: ["#2D99FF", "#83CFFF", "#A5F3FF", "#CCFAFF"],
  green: ["#2CD9C5", "#60F1C8", "#A4F7CC", "#C0F2DC"],
  yellow: ["#FFE700", "#FFEF5A", "#FFF7AE", "#FFF3D6"],
  red: ["#FF6C40", "#FF8F6D", "#FFBD98", "#FFF2D4"],
};

const COMMON = {
  common: { black: "#000", white: "#fff" },
  primary: { ...PRIMARY, contrastText: "#fff" },
  secondary: { ...SECONDARY, contrastText: "#fff" },
  info: { ...INFO, contrastText: "#fff" },
  success: { ...SUCCESS, contrastText: GREY[800] },
  warning: { ...WARNING, contrastText: GREY[800] },
  error: { ...ERROR, contrastText: "#fff" },
  grey: GREY,
  gradients: GRADIENTS,
  chart: CHART_COLORS,
  divider: GREY[500_24],
  action: {
    hover: GREY[500_8],
    selected: PRIMARY.lighter,
    disabled: GREY[500_80],
    disabledBackground: GREY[500_24],
    focus: GREY[500_24],
    hoverOpacity: 0.08,
    disabledOpacity: 0.48,
  },
  purple: { dark: "#4b32c7", darker: "#4b32c7", lighter: "#d5ccff" },
  positive: { main: "#11CABE" },
  negative: { main: "#FA2256" },
};

export const palette = {
  light: {
    ...COMMON,
    mode: "light" as ColorMode,
    text: { primary: GREY[800], secondary: GREY[600], disabled: GREY[500] },
    background: { paper: "#fff", default: "#fff", neutral: GREY[200] },
    action: { active: GREY[600], ...COMMON.action },
  },
  dark: {
    ...COMMON,
    mode: "dark" as ColorMode,
    text: { primary: "#fff", secondary: GREY[500], disabled: GREY[600] },
    background: { paper: GREY[800], default: "#141518", neutral: GREY[500_16] },
    action: { active: GREY[300], ...COMMON.action },
  },
};
