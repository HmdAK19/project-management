import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", maxWidth: 1320, mx: "auto", pb: 4 },
  searchField: { width: { xs: "100%", sm: 320 }, mb: 2 },
} satisfies Record<string, SxProps<Theme>>;
