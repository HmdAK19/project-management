import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    gap: { xs: 0.35, sm: 0.75 },
    flexShrink: 0,
  },
  iconAction: {
    display: { sm: "none" },
    width: 36,
    height: 36,
    borderRadius: 2.5,
  },
  primaryAction: {
    display: { xs: "none", lg: "inline-flex" },
    minWidth: 34,
    height: 34,
    borderRadius: 2,
    fontSize: 10,
    color: "text.secondary",
  },
} satisfies Record<string, SxProps<Theme>>;
