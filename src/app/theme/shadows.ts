import { alpha } from "@mui/material/styles";
import type { Shadows } from "@mui/material/styles";

import { palette } from "./palette";

const LIGHT_MODE = palette.light.grey[500];
const DARK_MODE = "#000000";

const createShadow = (dark: boolean): Shadows => {
  const levels = dark
    ? [
        "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
        "0 4px 12px rgba(0,0,0,0.18), 0 2px 4px rgba(0,0,0,0.08)",
        "0 8px 24px rgba(0,0,0,0.22), 0 4px 8px rgba(0,0,0,0.10)",
        "0 16px 48px rgba(0,0,0,0.28), 0 8px 16px rgba(0,0,0,0.12)",
        "0 24px 64px rgba(0,0,0,0.35), 0 12px 24px rgba(0,0,0,0.16)",
      ]
    : [
        "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.03)",
        "0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)",
        "0 8px 24px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)",
        "0 16px 48px rgba(0,0,0,0.10), 0 8px 16px rgba(0,0,0,0.06)",
        "0 24px 64px rgba(0,0,0,0.12), 0 12px 24px rgba(0,0,0,0.06)",
      ];
  const high = dark
    ? "0 32px 80px rgba(0,0,0,0.40)"
    : "0 32px 80px rgba(0,0,0,0.14)";
  return [
    "none",
    ...levels,
    ...Array.from({ length: 19 }, () => high),
  ] as Shadows;
};

const createCustomShadow = (color: string) => {
  const transparent = alpha(color, 0.16);
  return {
    z1: `0 1px 2px 0 ${transparent}`,
    z8: `0 8px 16px 0 ${transparent}`,
    z12: `0 12px 24px -4px ${transparent}`,
    z16: `0 16px 32px -4px ${transparent}`,
    z20: `0 20px 40px -4px ${transparent}`,
    z24: `0 24px 48px 0 ${transparent}`,

    primary: `0 8px 16px 0 ${alpha(palette.light.primary.main, 0.24)}`,
    info: `0 8px 16px 0 ${alpha(palette.light.info.main, 0.24)}`,
    secondary: `0 8px 16px 0 ${alpha(palette.light.secondary.main, 0.24)}`,
    success: `0 8px 16px 0 ${alpha(palette.light.success.main, 0.24)}`,
    warning: `0 8px 16px 0 ${alpha(palette.light.warning.main, 0.24)}`,
    error: `0 8px 16px 0 ${alpha(palette.light.error.main, 0.24)}`,

    card: `0 0 2px 0 ${alpha(color, 0.2)}, 0 12px 24px -4px ${alpha(
      color,
      0.12,
    )}`,
    dialog: `-40px 40px 80px -8px ${alpha(palette.light.common.black, 0.24)}`,
    dropdown: `0 0 2px 0 ${alpha(color, 0.24)}, -20px 20px 40px -4px ${alpha(
      color,
      0.24,
    )}`,
  };
};

export const customShadows = {
  light: createCustomShadow(LIGHT_MODE),
  dark: createCustomShadow(DARK_MODE),
};

export const shadows = {
  light: createShadow(false),
  dark: createShadow(true),
};
