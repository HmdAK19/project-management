import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    pb: 2,
  },
  content: { alignItems: "center" },
  logo: {
    width: 46,
    height: 46,
    borderRadius: 3,
    background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
    fontSize: "22px",
    color: "#ffffff",
    boxShadow: "0 10px 24px -8px rgba(79,70,229,.55)",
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
