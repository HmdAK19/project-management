import { alpha, type SxProps, type Theme } from "@mui/material/styles";

export const startupErrorPageStyles = {
  root: {
    minHeight: "var(--full-height)",
    display: "grid",
    placeItems: "center",
    px: 2,
    py: 4,
  },
  panel: {
    width: "100%",
    maxWidth: 560,
    overflow: "hidden",
    border: (theme) => `1px solid ${theme.glass.border}`,
    bgcolor: (theme) => theme.glass.surfaceStrong,
    boxShadow: (theme) => theme.glass.shadow,
    backdropFilter: "blur(20px)",
  },
  accent: {
    height: 4,
    background: (theme) =>
      `linear-gradient(90deg, ${theme.palette.error.main}, ${theme.palette.warning.main})`,
  },
  content: {
    p: { xs: 3, sm: 4 },
  },
  icon: {
    width: 52,
    height: 52,
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: 2.5,
    color: "error.main",
    bgcolor: (theme) => alpha(theme.palette.error.main, 0.12),
  },
  eyebrow: {
    fontWeight: 700,
  },
  title: {
    fontWeight: 750,
  },
  description: {
    lineHeight: 1.9,
  },
  retryButton: {
    gap: 1,
    "& .MuiButton-startIcon": {
      m: 0,
    },
  },
} satisfies Record<string, SxProps<Theme>>;
