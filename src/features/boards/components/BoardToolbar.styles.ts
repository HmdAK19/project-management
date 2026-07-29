import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    px: { xs: 1.25, sm: 2, md: 3 },
    py: 1.25,
    display: "flex",
    alignItems: { xs: "stretch", sm: "center" },
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: "space-between",
    gap: 1.5,
    bgcolor: "background.paper",
  },
  activeContainer: {
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: 1.5,
  },
  activeSelect: {
    minWidth: { xs: 0, sm: 240 },
    maxWidth: 360,
    flex: { xs: 1, sm: "none" },
    "& .MuiSelect-select": { fontWeight: 700 },
  },
  primaryActiveContainer: { minWidth: 0, display: { xs: "none", md: "block" } },
  newContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: { xs: "space-between", sm: "flex-end" },
    gap: 0.5,
  },
  newButton: { minHeight: 40, boxShadow: "none" },
  editMenuItem: { gap: 1 },
  destructiveMenuItem: { gap: 1, color: "error.main" },
} satisfies Record<string, SxProps<Theme>>;
