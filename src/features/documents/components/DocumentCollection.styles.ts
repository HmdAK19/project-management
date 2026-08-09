import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      md: "repeat(2, minmax(0, 1fr))",
      xl: "repeat(3, minmax(0, 1fr))",
    },
    gap: 2,
    p: 2,
  },
} satisfies Record<string, SxProps<Theme>>;
