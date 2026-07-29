import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { fontWeight: 700 },
  icon: { flexShrink: 0 },
} satisfies Record<string, SxProps<Theme>>;
