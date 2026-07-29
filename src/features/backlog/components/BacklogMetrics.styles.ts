import type { SxProps, Theme } from "@mui/material/styles";
export const componentStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
    gap: 2,
    mb: 2,
  },
  metric: { p: 2, borderRadius: 3 },
} satisfies Record<string, SxProps<Theme>>;
