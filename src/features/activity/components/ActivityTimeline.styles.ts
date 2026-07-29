import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { flex: 1, minWidth: 0 },
  statusBadge: { height: 21, fontWeight: 750 },
  timeline: { mt: 0.25, color: "text.secondary" },
  emptyDetailsContainer: {
    mt: 1.25,
    pt: 1.25,
    borderTop: 1,
    borderColor: "divider",
  },
  emptyDetailsText: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" },
  primaryTimeline: { overflow: "hidden" },
  contentGroup: { mb: 1.25 },
  primaryStatusBadge: { height: 20 },
  separator: { height: 1, bgcolor: "divider", flex: 1 },
} satisfies Record<string, SxProps<Theme>>;
