import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
    gap: 1.5,
    mb: 2.5,
  },
  metric: { p: 2, borderRadius: 3 },
  metricIcon: { color: "primary.main", display: "flex" },
} satisfies Record<string, SxProps<Theme>>;
