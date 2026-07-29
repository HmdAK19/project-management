import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
    gap: 2,
  },
  dialogActions: { px: 0, pb: 0 },
} satisfies Record<string, SxProps<Theme>>;
