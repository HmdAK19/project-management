import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { mb: 0.75 },
  workspaceBadge: { height: 22, fontSize: 10 },
  title: { mt: 0.5 },
} satisfies Record<string, SxProps<Theme>>;
