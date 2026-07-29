import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    flexWrap: "wrap",
    p: 1.5,
    borderBottom: 1,
    borderColor: "divider",
    "& .MuiFormControl-root": {
      flex: { xs: "1 1 calc(50% - 8px)", sm: "0 1 auto" },
    },
  },
  searchField: { minWidth: { xs: "100%", md: 320 }, flex: { md: 1 } },
  statusOptionSelect: { minWidth: 125 },
  priorityOptionSelect: { minWidth: 120 },
  allAssigneesSelect: { minWidth: 135 },
  updatedSelect: { minWidth: 135, gap: 1 },
} satisfies Record<string, SxProps<Theme>>;
