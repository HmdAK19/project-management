import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    gap: 1,
    p: 1.5,
    flexWrap: "wrap",
    borderBottom: 1,
    borderColor: "divider",
  },
  searchField: { minWidth: { xs: "100%", md: 320 }, flex: 1 },
  allField: { minWidth: 140 },
  otherField: { minWidth: 150 },
} satisfies Record<string, SxProps<Theme>>;
