import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", maxWidth: 1600, mx: "auto", pb: 3 },
  titleContainer: {
    display: "flex",
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    gap: 2,
    flexDirection: { xs: "column", sm: "row" },
    mb: 2.5,
  },
  badge: { mt: 0.4 },
  planContainer: {
    display: "grid",
    gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
    gap: 1.5,
    mb: 2,
  },
  timelinePageSection: { p: 1.5, borderRadius: 2.5 },
  resultsPanel: {
    borderRadius: 3,
    overflow: "hidden",
    boxShadow: "0 10px 35px rgba(15, 23, 42, .04)",
  },
  primaryTimelinePageSection: { p: 2 },
} satisfies Record<string, SxProps<Theme>>;
