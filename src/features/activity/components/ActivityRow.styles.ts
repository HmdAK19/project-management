import type { CSSProperties } from "react";

import type { SxProps, Theme } from "@mui/material/styles";

export const activityRowStyles = {
  timelineItem: (isLast: boolean): SxProps<Theme> => ({
    position: "relative",
    ps: 4,
    pb: isLast ? 0.5 : 2.25,
    "&::before": {
      content: '""',
      display: isLast ? "none" : "block",
      position: "absolute",
      insetInlineStart: 6,
      top: 22,
      bottom: -4,
      width: "1px",
      bgcolor: "divider",
    },
  }),
  timelineMarker: (categoryColor: string): SxProps<Theme> => ({
    position: "absolute",
    insetInlineStart: 1,
    top: 18,
    width: 11,
    height: 11,
    borderRadius: "50%",
    bgcolor: categoryColor,
    border: 3,
    borderColor: "background.paper",
    boxShadow: `0 0 0 1px ${categoryColor}55`,
    zIndex: 1,
  }),
  activityCard: (categoryColor: string): SxProps<Theme> => ({
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    p: 1.75,
    border: 1,
    borderColor: "divider",
    borderRadius: 2.5,
    bgcolor: "background.paper",
    backgroundClip: "padding-box",
    cursor: "pointer",
    transition:
      "transform .18s ease, border-color .18s ease, box-shadow .18s ease",
    "&:hover": {
      transform: "translateY(-1px)",
      borderColor: `${categoryColor}65`,
      boxShadow: `0 8px 22px ${categoryColor}12`,
    },
  }),
  userAvatar: (avatarColor?: string): SxProps<Theme> => ({
    width: 36,
    height: 36,
    fontSize: 11,
    bgcolor: avatarColor,
    flexShrink: 0,
  }),
  activityContent: {
    minWidth: 0,
    flexGrow: 1,
  } satisfies SxProps<Theme>,
  taskKeyBadge: {
    height: 22,
  } satisfies SxProps<Theme>,
  metadataRow: {
    mt: 0.5,
    color: "text.secondary",
  } satisfies SxProps<Theme>,
  categoryIcon: (categoryColor: string): SxProps<Theme> => ({
    display: "flex",
    color: categoryColor,
  }),
  expandButton: (isOpen: boolean): SxProps<Theme> => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
    borderRadius: 1.5,
    color: "text.secondary",
    bgcolor: isOpen ? "action.selected" : "transparent",
    flexShrink: 0,
  }),
  detailsContainer: {
    mt: 1.5,
    pt: 1.5,
    borderTop: 1,
    borderColor: "divider",
  } satisfies SxProps<Theme>,
  detailsText: {
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
  } satisfies SxProps<Theme>,
};

export const getChevronStyle = (isOpen: boolean): CSSProperties => ({
  transform: isOpen ? "rotate(180deg)" : undefined,
  transition: "transform .2s",
});
