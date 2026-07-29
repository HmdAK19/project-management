import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", maxWidth: 1320, mx: "auto", pb: 4 },
  titleContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    gap: 2,
    flexDirection: { xs: "column", sm: "row" },
    mb: 3,
  },
  planContainer: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
    gap: 2,
    mb: 3,
  },
  activeSprintPanel: { p: 2, borderRadius: 3 },
  allContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: 1,
    borderColor: "divider",
    mb: 2,
  },
  inProgressBadge: { display: { xs: "none", md: "flex" } },
} satisfies Record<string, SxProps<Theme>>;
