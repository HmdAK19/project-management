import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    gap: 1.25,
    flexWrap: "wrap",
    alignItems: "center",
    "& > *": { minHeight: 40 },
  },
  searchField: { flex: { xs: "1 0 100%", sm: "1 1 280px" } },
  priorityField: {
    flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 auto" },
    minWidth: { sm: 135 },
  },
  lowField: {
    flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 auto" },
    minWidth: { sm: 140 },
  },
  createButton: { width: { xs: "100%", sm: "auto" } },
} satisfies Record<string, SxProps<Theme>>;
