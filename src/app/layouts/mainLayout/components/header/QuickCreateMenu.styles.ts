import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    height: 36,
    px: { xs: 1.25, md: 2 },
    borderRadius: 2.5,
    fontSize: 12,
    fontWeight: 900,
    whiteSpace: "nowrap",
    boxShadow: "0 8px 18px -10px rgba(37,99,235,.8)",
  },
  taskMenuItem: { borderRadius: 2 },
} satisfies Record<string, SxProps<Theme>>;
