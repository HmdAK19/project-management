import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: { xs: 2, md: 3 } },
  descriptionText: { mt: 0.5, mb: 1, fontSize: 13 },
} satisfies Record<string, SxProps<Theme>>;
