import type { CSSProperties } from "react";

import type { SxProps, Theme } from "@mui/material/styles";

import type { ToastType } from "./ToastContext";

export const componentStyles = {
  root: {
    position: "fixed",
    bottom: { xs: 16, sm: 24 },
    left: { xs: 16, sm: 24 },
    right: { xs: 16, sm: "auto" },
    display: "flex",
    flexDirection: "column-reverse",
    alignItems: "center",
    gap: 1.5,
    zIndex: 2000,
    pointerEvents: "none",
  },
  alert: {
    bgcolor: "transparent",
    color: "inherit",
    py: 1,
  },
} satisfies Record<string, SxProps<Theme>>;

export const nativeStyles = {
  toastItem: { pointerEvents: "auto" },
} satisfies Record<string, CSSProperties>;

export const getToastPaperSx = (
  theme: Theme,
  type: ToastType,
): SxProps<Theme> => ({
  minWidth: { xs: 0, sm: 280 },
  maxWidth: { xs: "100%", sm: 420 },
  bgcolor: theme.palette[type].main,
  color: theme.palette.getContrastText(theme.palette[type].main),
  borderRadius: 2,
  overflow: "hidden",
});
