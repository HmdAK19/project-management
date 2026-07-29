import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 2,
  },
  statusContainer: { minWidth: 0 },
  primaryStatusContainer: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mb: 0.75,
    flexWrap: "wrap",
  },
  statusBadge: { textTransform: "capitalize" },
  descriptionText: { display: "flex", alignItems: "center", gap: 0.75 },
  editMenuItem: { gap: 1 },
  destructiveMenuItem: { gap: 1, color: "error.main" },
  sprintCardSection: {
    display: "flex",
    gap: 1,
    p: 1.5,
    borderRadius: 2,
    bgcolor: "action.hover",
  },
  splitContentRow: {
    display: "flex",
    justifyContent: "space-between",
    mb: 0.75,
  },
  linearProgress: { height: 7, borderRadius: 4 },
  totalTasksContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    flexWrap: "wrap",
  },
  primaryTotalTasksContainer: { display: "flex", gap: 2 },
  totalTasks: { display: "flex", gap: 0.5, alignItems: "center" },
  completedTasks: {
    display: "flex",
    gap: 0.5,
    alignItems: "center",
    color: "success.main",
  },
  sectionDivider: { mb: 2 },
} satisfies Record<string, SxProps<Theme>>;
