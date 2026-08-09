import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    flexDirection: { xs: "column", sm: "row" },
    gap: 2,
    mb: 3,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
    gap: 2,
    mb: 3,
  },
  metric: { p: 2, borderRadius: 3 },
} satisfies Record<string, SxProps<Theme>>;
