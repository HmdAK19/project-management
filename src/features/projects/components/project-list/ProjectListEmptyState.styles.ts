import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { borderRadius: 4, textAlign: "center", py: 8, borderStyle: "dashed" },
  noResultsTitle: { mt: 2 },
  primaryNoResultsTitle: { mt: 0.5, mb: 2.5 },
} satisfies Record<string, SxProps<Theme>>;
