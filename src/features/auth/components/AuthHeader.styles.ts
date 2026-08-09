import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    pb: 2,
  },
  content: { alignItems: "center" },
  logo: {
    filter: "drop-shadow(0 12px 18px rgba(79,70,229,.28))",
  },
  title: { fontWeight: 900, lineHeight: 1.2 },
  subtitle: {
    fontSize: "10px",
    fontWeight: 900,
    color: "primary.main",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
  },
} satisfies Record<string, SxProps<Theme>>;
