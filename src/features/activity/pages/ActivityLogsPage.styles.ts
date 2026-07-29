import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", maxWidth: 1180, mx: "auto", pb: 4 },
  retryHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    flexDirection: { xs: "column", sm: "row" },
    gap: 2,
    mb: 2.5,
  },
  badge: { mt: 0.4 },
  descriptionGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" },
    gap: 1.5,
    mb: 2,
  },
  todayPanel: { p: 1.5, borderRadius: 2.5 },
  activityLogsSection: { borderRadius: 3, overflow: "hidden" },
  activityLogsContent: { p: { xs: 1.5, md: 2.5 } },
} satisfies Record<string, SxProps<Theme>>;
