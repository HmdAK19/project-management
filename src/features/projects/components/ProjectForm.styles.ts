import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { fontWeight: 800 },
  edit: { mb: 3 },
  color: { mb: 1 },
  dialogActions: { p: 2.5, pt: 1 },
} satisfies Record<string, SxProps<Theme>>;
