import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  loadErrorContainer: {
    display: "grid",
    placeItems: "center",
    minHeight: "70vh",
  },
} satisfies Record<string, SxProps<Theme>>;
