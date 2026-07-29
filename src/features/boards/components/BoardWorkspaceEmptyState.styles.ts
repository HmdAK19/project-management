import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "grid",
    placeItems: "center",
    minHeight: "70vh",
    textAlign: "center",
    gap: 2,
  },
} satisfies Record<string, SxProps<Theme>>;
