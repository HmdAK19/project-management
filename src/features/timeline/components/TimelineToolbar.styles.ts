import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    gap: 1.25,
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    p: 1.5,
    borderBottom: 1,
    borderColor: "divider",
  },
  searchContainer: {
    display: "flex",
    gap: 1,
    flexWrap: "wrap",
    minWidth: 0,
    flex: 1,
    "& .MuiButtonGroup-root": { maxWidth: "100%" },
  },
  searchField: { width: { xs: "100%", sm: 230 } },
  buttonGroup: {
    borderRadius: 2,
    overflow: "hidden",
    "& .MuiButton-root": { borderRadius: 0 },
    "& .MuiButtonGroup-firstButton": {
      borderStartStartRadius: "inherit",
      borderEndStartRadius: "inherit",
    },
    "& .MuiButtonGroup-lastButton": {
      borderStartEndRadius: "inherit",
      borderEndEndRadius: "inherit",
    },
  },
  allAssigneesField: { minWidth: 145 },
  todayTooltipContainer: {
    display: "flex",
    gap: 1,
    flexWrap: "wrap",
    width: { xs: "100%", sm: "auto" },
    justifyContent: { xs: "space-between", sm: "flex-end" },
  },
} satisfies Record<string, SxProps<Theme>>;
