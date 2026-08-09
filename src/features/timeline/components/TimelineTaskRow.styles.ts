import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  summary: { px: 2, minWidth: 0 },
  assignee: { width: 30, height: 30, fontSize: 11 },
  summaryText: { minWidth: 0, flex: 1 },
  barTitle: {
    position: "absolute",
    inset: 0,
    display: "grid",
    placeItems: "center",
    px: 1,
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  },
} satisfies Record<string, SxProps<Theme>>;

export const getGridSx = (
  timelineWidth: number,
  sidebarWidth: number,
): SxProps<Theme> => ({
  display: "grid",
  gridTemplateColumns: `${sidebarWidth}px ${timelineWidth}px`,
  height: 64,
  borderBottom: 1,
  borderColor: "divider",
  "&:hover": { bgcolor: "action.hover" },
});

export const getTimelineCellsSx = (
  width: number,
  divider: string,
): SxProps<Theme> => ({
  position: "relative",
  backgroundImage: `repeating-linear-gradient(to right, transparent 0, transparent ${width - 1}px, ${divider} ${width - 1}px, ${divider} ${width}px)`,
});

export const getBarSx = (
  left: number,
  width: number,
  color: string,
): SxProps<Theme> => ({
  position: "absolute",
  left: left + 4,
  top: 13,
  width,
  height: 38,
  borderRadius: 2,
  bgcolor: `${color}22`,
  border: `1px solid ${color}66`,
  overflow: "hidden",
  cursor: "pointer",
  transition: "transform .18s, box-shadow .18s",
  "&:hover": { transform: "translateY(-2px)", boxShadow: 3 },
});

export const getBarProgressSx = (color: string): SxProps<Theme> => ({
  height: "100%",
  opacity: 0.18,
  bgcolor: "transparent",
  "& .MuiLinearProgress-bar": { bgcolor: color },
});
