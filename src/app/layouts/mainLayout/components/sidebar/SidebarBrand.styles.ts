import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    transition: "transform 180ms ease",
    "@media (prefers-reduced-motion: no-preference)": {
      "&:hover": { transform: "translateY(-1px) scale(1.03)" },
    },
  },
  sidebarBrandSection: { minWidth: 0 },
  description: { fontWeight: 900, wordBreak: "break-all", lineHeight: 1.1 },
  descriptionText: {
    fontSize: "9px",
    fontWeight: "bold",
    color: "primary.main",
    textTransform: "uppercase",
  },
  iconAction: { display: { md: "none" } },
} satisfies Record<string, SxProps<Theme>>;
