import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    flexWrap: "wrap",
    p: 2,
    borderBottom: 1,
    borderColor: "divider",
    bgcolor: "action.hover",
  },
  destination: { minWidth: 210 },
} satisfies Record<string, SxProps<Theme>>;
