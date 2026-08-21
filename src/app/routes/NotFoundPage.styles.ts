import { alpha } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    position: "relative",
    isolation: "isolate",
    minHeight: "100dvh",
    display: "grid",
    placeItems: "center",
    overflow: "hidden",
    px: { xs: 2, sm: 3 },
    py: { xs: 4, sm: 6 },
    bgcolor: "background.default",
  },
  ambientGlow: {
    position: "absolute",
    zIndex: -1,
    width: { xs: 300, sm: 520 },
    height: { xs: 300, sm: 520 },
    borderRadius: "50%",
    background: (theme) =>
      `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.2)} 0%, transparent 68%)`,
    transform: "translate(30%, -28%)",
    insetBlockStart: 0,
    insetInlineEnd: 0,
    pointerEvents: "none",
  },
  card: {
    width: "100%",
    maxWidth: 680,
    p: { xs: 3, sm: 5, md: 6 },
    borderRadius: { xs: 4, sm: 5 },
    borderColor: "divider",
    bgcolor: (theme) => alpha(theme.palette.background.paper, 0.88),
    backdropFilter: "blur(22px) saturate(165%)",
    boxShadow: (theme) => theme.shadows[8],
    textAlign: "center",
  },
  brand: {
    mx: "auto",
    mb: 2.5,
  },
  code: {
    display: "block",
    color: "primary.main",
    fontSize: { xs: "4.5rem", sm: "6rem" },
    lineHeight: 0.9,
    fontWeight: 900,
    letterSpacing: "-0.06em",
  },
  title: {
    mt: 2.5,
    fontWeight: 900,
    fontSize: { xs: "1.55rem", sm: "2rem" },
  },
  description: {
    maxWidth: 500,
    mx: "auto",
    mt: 1.5,
    lineHeight: 1.9,
  },
  actions: {
    mt: 4,
  },
  primaryAction: {
    minWidth: { sm: 180 },
  },
} satisfies Record<string, SxProps<Theme>>;
