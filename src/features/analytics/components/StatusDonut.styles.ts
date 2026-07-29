import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    mt: 3,
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 3,
  },
  centeredContent: { zIndex: 1, textAlign: "center" },
  metricValue: { fontSize: 25, fontWeight: 800 },
  contentGrid: { display: "grid", gap: 1.1, flex: 1, minWidth: 150 },
  splitContentRow: { display: "flex", justifyContent: "space-between", gap: 2 },
} satisfies Record<string, SxProps<Theme>>;
