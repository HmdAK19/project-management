import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: { xs: 2, md: 3 } },
  mainContainer: {
    maxWidth: 1500,
    mx: "auto",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: { xs: 2, md: 3 },
    pb: { xs: 3, md: 5 },
  },
  helloContainer: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    gap: 2,
  },
  primaryHelloContainer: { display: "grid", gap: 0.75 },
  secondaryHelloContainer: { display: "flex", alignItems: "center", gap: 1 },
  hello: { fontSize: 13 },
  recentGrid: { mt: 0.25 },
  insightContainer: {
    height: "100%",
    p: 2.5,
    borderRadius: 3.5,
    color: "white",
    background: "linear-gradient(135deg,#312E81 0%,#5B21B6 55%,#7C3AED 100%)",
    boxShadow: 4,
  },
  insight: { mt: 2 },
  primaryInsight: { mt: 1, opacity: 0.82, fontSize: 13 },
  linearProgress: {
    mt: 3,
    height: 7,
    borderRadius: 9,
    bgcolor: "rgba(255,255,255,.18)",
    "& .MuiLinearProgress-bar": {
      bgcolor: "white",
      borderRadius: 9,
    },
  },
  complete: { display: "block", mt: 1, opacity: 0.8 },
} satisfies Record<string, SxProps<Theme>>;
