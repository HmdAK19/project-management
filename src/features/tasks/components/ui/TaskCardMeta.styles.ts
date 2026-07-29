import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 1,
    mt: 1.5,
  },
  priorityContainer: { display: "flex", alignItems: "center" },
  sprintBadge: {
    height: 24,
    fontSize: "0.7rem",
    "& .MuiChip-icon": {
      ml: 0.5,
    },
  },
  notScheduledBadge: {
    height: 24,
    maxWidth: 130,
    fontSize: "0.68rem",
    "& .MuiChip-label": { overflow: "hidden", textOverflow: "ellipsis" },
  },
  labelsContainer: { display: "flex", alignItems: "center", gap: 0.5 },
  labelIcon: { opacity: 0.6 },
  unassigned: {
    fontSize: "0.7rem",
    color: "text.secondary",
  },
  spacerContainer: { flex: 1 },
} satisfies Record<string, SxProps<Theme>>;
