import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0,1fr) auto",
      md: "minmax(0,1fr) auto auto minmax(170px,auto)",
    },
    gap: 1,
    alignItems: "center",
    p: 1.25,
    border: 1,
    borderColor: "divider",
    borderRadius: 2.5,
  },
  summary: { minWidth: 0 },
  priority: { textTransform: "capitalize" },
  status: { display: { xs: "none", md: "flex" } },
  actions: { display: "flex", alignItems: "center" },
  destination: { minWidth: 120, mr: 0.5 },
} satisfies Record<string, SxProps<Theme>>;
