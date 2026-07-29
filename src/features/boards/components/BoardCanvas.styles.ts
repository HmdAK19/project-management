import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    minWidth: "var(--board-column-width)",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
} satisfies Record<string, SxProps<Theme>>;
