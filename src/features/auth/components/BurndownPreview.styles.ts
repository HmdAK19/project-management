import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    my: 4,
    position: "relative",
    height: 160,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  verticalLayout: {
    position: "absolute",
    inset: 0,
    borderRadius: 3,
    border: "1px solid",
    borderColor: "rgba(255,255,255,0.16)",
    p: 2.5,
    background:
      "linear-gradient(145deg, rgba(255,255,255,.12), rgba(255,255,255,.045))",
    backdropFilter: "blur(10px)",
    boxShadow:
      "inset 0 1px 0 rgba(255,255,255,.08), 0 20px 45px rgba(2,6,23,.2)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  splitContentRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  helperText: {
    fontSize: "8px",
    fontWeight: 700,
    color: "rgba(255,255,255,0.6)",
    fontFamily: "monospace",
  },
  descriptionText: { fontSize: "8px", color: "success.main", fontWeight: 700 },
  primarySplitContentRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mt: 1,
  },
  primaryDescriptionText: {
    fontSize: "9px",
    fontWeight: 800,
    color: "rgba(255,255,255,0.8)",
  },
  secondaryDescriptionText: {
    fontSize: "9px",
    fontFamily: "monospace",
    color: "#86efac",
    fontWeight: 700,
  },
} satisfies Record<string, SxProps<Theme>>;
