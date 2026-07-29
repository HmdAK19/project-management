import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    gridColumn: { lg: "span 5" },
    display: { xs: "none", lg: "flex" },
    flexDirection: "column",
    justifyContent: "space-between",
    p: 5,
    position: "relative",
    overflow: "hidden",
    minHeight: "100%",
    background:
      "linear-gradient(145deg, #172554 0%, #1E3A8A 38%, #312E81 72%, #4C1D95 100%)",
  },
  patternOverlay: {
    position: "absolute",
    inset: 0,
    opacity: 0.075,
    backgroundImage: "radial-gradient(#fff 1.2px, transparent 1px)",
    backgroundSize: "16px 16px",
    pointerEvents: "none",
  },
  content: { position: "relative", zIndex: 10 },
  badge: {
    alignSelf: "flex-start",
    bgcolor: "rgba(255,255,255,.09)",
    border: "1px solid rgba(255,255,255,.16)",
    px: 2,
    py: 0.5,
    borderRadius: "10px",
  },
  badgeContent: { alignItems: "center" },
  badgeLabel: {
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "rgba(255,255,255,.88)",
  },
  title: {
    fontWeight: 900,
    mb: 1,
    lineHeight: 1.25,
    color: "white",
    letterSpacing: "-.02em",
  },
  description: {
    lineHeight: 1.5,
    fontWeight: 500,
    color: "rgba(255,255,255,.68)",
  },
  footerText: { color: "rgba(255,255,255,0.4)", fontWeight: 700 },
} satisfies Record<string, SxProps<Theme>>;
