import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  memberGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
      lg: "repeat(3, 1fr)",
    },
    gap: 2,
  },
} satisfies Record<string, SxProps<Theme>>;
