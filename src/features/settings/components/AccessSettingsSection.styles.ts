import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  roleHint: { mt: 2 },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
    gap: 2,
    mt: 2.5,
  },
  metric: { p: 2, border: 1, borderColor: "divider", borderRadius: 3 },
  metricValue: { mt: 1 },
  openAccessAction: { mt: 3 },
} satisfies Record<string, SxProps<Theme>>;
