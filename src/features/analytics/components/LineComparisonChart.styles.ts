import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { py: 8, textAlign: "center" },
  chartViewport: { mt: 3, overflowX: "auto" },
  chart: { minWidth: 430 },
  summaryRow: { display: "flex", justifyContent: "space-between", mt: -1 },
  helperText: { maxWidth: 70 },
  legend: { display: "flex", gap: 2, mt: 2 },
  currentMarker: {
    display: "inline-block",
    width: 9,
    height: 9,
    borderRadius: 9,
    bgcolor: "#10B981",
    me: 0.75,
  },
  comparisonMarker: {
    display: "inline-block",
    width: 9,
    height: 9,
    borderRadius: 9,
    bgcolor: "#8B5CF6",
    me: 0.75,
  },
} satisfies Record<string, SxProps<Theme>>;
