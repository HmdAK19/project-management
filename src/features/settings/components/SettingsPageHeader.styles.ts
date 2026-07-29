import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { mb: 3 },
  titleRow: { display: "flex", alignItems: "center", gap: 1 },
  intro: { mt: 0.5, fontSize: 13 },
} satisfies Record<string, SxProps<Theme>>;
