import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", maxWidth: 1320, mx: "auto", pb: 4 },
  retrySection: { mb: 3 },
  summaryGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
    gap: 2,
    mb: 3,
  },
  unscheduledPanel: { p: 2, borderRadius: 3 },
  backlogPanel: { borderRadius: 3, overflow: "hidden" },
  sectionHeader: { p: 2, borderBottom: 1, borderColor: "divider" },
  bulkActionsBar: {
    px: 2,
    py: 1.25,
    display: "flex",
    alignItems: "center",
    gap: 1.25,
    flexWrap: "wrap",
    bgcolor: "action.selected",
    borderBottom: 1,
    borderColor: "divider",
  },
  destinationSelect: { minWidth: 210 },
  backlogContent: { p: 2 },
} satisfies Record<string, SxProps<Theme>>;
