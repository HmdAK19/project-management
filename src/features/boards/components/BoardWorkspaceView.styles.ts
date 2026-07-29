import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    flex: 1,
    minHeight: 0,
    mx: { xs: -1, sm: -2, md: -3 },
    mt: { xs: -1, sm: -2, md: -3 },
    mb: { xs: -1, sm: -2, md: -3 },
    display: "flex",
    flexDirection: "column",
    bgcolor: "background.default",
    overflow: "hidden",
  },
  canvas: { flex: 1, overflow: "hidden" },
} satisfies Record<string, SxProps<Theme>>;
