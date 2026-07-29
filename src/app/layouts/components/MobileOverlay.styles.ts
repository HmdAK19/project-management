import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    bgcolor: "background.overlay",
    backdropFilter: "blur(2px)",
    zIndex: 40,
    display: { md: "none" },
    transition: "opacity 300ms",
  },
} satisfies Record<string, SxProps<Theme>>;
