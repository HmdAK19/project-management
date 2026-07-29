import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    ml: 0.5,
    border: "none",
    bgcolor: "transparent",
    cursor: "pointer",
    p: 0,
    display: "flex",
    alignItems: "center",
    color: "inherit",
    opacity: 0.7,
    "&:hover": { opacity: 1 },
  },
} satisfies Record<string, SxProps<Theme>>;
