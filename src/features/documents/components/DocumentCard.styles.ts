import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    p: 2.25,
    borderRadius: 3,
    minHeight: 240,
    display: "flex",
    flexDirection: "column",
  },
  title: { mt: 1.5, mb: 0.5 },
  preview: { flex: 1, color: "text.secondary", overflow: "hidden" },
  divider: { my: 1.5 },
} satisfies Record<string, SxProps<Theme>>;
