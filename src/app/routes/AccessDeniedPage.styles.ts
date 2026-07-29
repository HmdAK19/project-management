import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    minHeight: "min(720px, calc(100dvh - 120px))",
    display: "grid",
    placeItems: "center",
    p: 2,
  },
  sectionTitle: { mt: 2 },
  description: { mt: 1.5, lineHeight: 1.8 },
  accessDeniedSection: { mt: 3 },
} satisfies Record<string, SxProps<Theme>>;
