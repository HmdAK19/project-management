import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", maxWidth: 1500, mx: "auto", pb: 3 },
  titleContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    flexDirection: { xs: "column", sm: "row" },
    gap: 2,
    mb: 2.5,
  },
  description: { mt: 0.4 },
  createContainer: {
    display: "grid",
    gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
    gap: 1.5,
    mb: 2,
  },
  allIssuesPageSection: { p: 1.5, borderRadius: 2.5 },
  resultsPanel: {
    borderRadius: 3,
    overflow: "hidden",
    boxShadow: "0 10px 35px rgba(15, 23, 42, .04)",
  },
  filteredTitleGroup: { p: 2 },
  sectionFooter: { px: 2, py: 1.25, borderTop: 1, borderColor: "divider" },
} satisfies Record<string, SxProps<Theme>>;
