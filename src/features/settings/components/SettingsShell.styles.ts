import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0,1fr)",
      md: "250px minmax(0,1fr)",
      lg: "280px minmax(0,1fr)",
    },
    gap: { xs: 2, md: 3, lg: 4 },
    alignItems: "start",
  },
  navPanel: {
    p: { xs: 0.75, md: 1.25 },
    width: "100%",
    minWidth: 0,
    position: { md: "sticky" },
    top: { md: 16 },
    overflowX: { xs: "auto", md: "visible" },
  },
  list: {
    display: { xs: "flex", md: "block" },
    minWidth: { xs: "max-content", md: 0 },
  },
  listItemButton: {
    borderRadius: 2.5,
    mb: { md: 0.5 },
    px: { xs: 1.25, md: 1.75 },
    minHeight: 46,
    gap: 0.5,
  },
  listItemText: { minWidth: 0 },
} satisfies Record<string, SxProps<Theme>>;
