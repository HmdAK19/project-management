import { alpha, type SxProps, type Theme } from "@mui/material/styles";

import type { ErrorViewLayout, ErrorViewSize } from "./ErrorView";

const cardWidths: Record<ErrorViewSize, number> = { sm: 420, md: 520, lg: 620 };
const iconSizes: Record<ErrorViewSize, number> = { sm: 48, md: 60, lg: 72 };

export const errorViewStyles = {
  root: (layout: ErrorViewLayout): SxProps<Theme> => ({
    width: "100%",
    minWidth: 0,
    ...(layout === "page"
      ? {
          minHeight: "var(--full-height, 100dvh)",
          display: "grid",
          placeItems: "center",
          p: { xs: 2, sm: 3, md: 4 },
          overflow: "hidden",
          position: "relative",
          isolation: "isolate",
          "&::before": {
            content: '""',
            position: "absolute",
            zIndex: -1,
            width: { xs: 300, sm: 520 },
            height: { xs: 300, sm: 520 },
            insetInlineStart: "8%",
            insetBlockStart: "8%",
            borderRadius: "50%",
            bgcolor: (theme: Theme) => alpha(theme.palette.primary.main, 0.1),
            filter: "blur(80px)",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            zIndex: -1,
            width: { xs: 240, sm: 440 },
            height: { xs: 240, sm: 440 },
            insetInlineEnd: "5%",
            insetBlockEnd: "5%",
            borderRadius: "50%",
            bgcolor: (theme: Theme) => alpha(theme.palette.secondary.main, 0.1),
            filter: "blur(90px)",
          },
        }
      : { py: { xs: 2, md: 3 } }),
  }),
  card: (size: ErrorViewSize, layout: ErrorViewLayout): SxProps<Theme> => ({
    width: "100%",
    maxWidth: cardWidths[size],
    mx: "auto",
    overflow: "hidden",
    borderRadius: { xs: 3, sm: 4 },
    border: (theme) => `1px solid ${theme.glass.borderStrong}`,
    bgcolor: (theme) => theme.glass.surfaceStrong,
    backdropFilter: (theme) => theme.glass.blur,
    WebkitBackdropFilter: (theme) => theme.glass.blur,
    boxShadow: (theme) =>
      layout === "page" ? theme.glass.shadowHover : theme.glass.shadow,
  }),
  accent: {
    height: 4,
    background: (theme: Theme) =>
      `linear-gradient(90deg, ${theme.palette.error.main}, ${theme.palette.warning.main})`,
  } satisfies SxProps<Theme>,
  content: (size: ErrorViewSize): SxProps<Theme> => ({
    p: { xs: size === "sm" ? 2.5 : 3, sm: size === "lg" ? 5 : 4 },
    gap: { xs: 2, sm: 2.5 },
    textAlign: "center",
  }),
  icon: (size: ErrorViewSize): SxProps<Theme> => {
    const iconSize = iconSizes[size];
    return {
      width: iconSize,
      height: iconSize,
      display: "grid",
      placeItems: "center",
      flexShrink: 0,
      borderRadius: "50%",
      color: "error.main",
      bgcolor: (theme) => alpha(theme.palette.error.main, 0.11),
      boxShadow: (theme) =>
        `0 0 0 8px ${alpha(theme.palette.error.main, 0.045)}`,
      "& svg": {
        width: Math.round(iconSize * 0.48),
        height: Math.round(iconSize * 0.48),
      },
    };
  },
  copy: { width: "100%", maxWidth: 440 } satisfies SxProps<Theme>,
  title: {
    fontWeight: 800,
    lineHeight: 1.45,
    overflowWrap: "anywhere",
  } satisfies SxProps<Theme>,
  description: {
    lineHeight: 1.9,
    maxWidth: 400,
    overflowWrap: "anywhere",
  } satisfies SxProps<Theme>,
  action: {
    mt: 0.5,
    width: { xs: "100%", sm: "auto" },
    "& .MuiButton-root": { minWidth: { xs: "100%", sm: 140 } },
  } satisfies SxProps<Theme>,
};
