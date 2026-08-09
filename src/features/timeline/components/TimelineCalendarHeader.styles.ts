import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  workItemHeader: { display: "flex", alignItems: "center", px: 2 },
  daysRow: { display: "flex" },
  monthLabel: { display: "block", height: 18, fontSize: 10 },
} satisfies Record<string, SxProps<Theme>>;

export const getCalendarGridSx = (
  timelineWidth: number,
  sidebarWidth: number,
): SxProps<Theme> => ({
  display: "grid",
  gridTemplateColumns: `${sidebarWidth}px ${timelineWidth}px`,
  position: "sticky",
  top: 0,
  zIndex: 5,
  bgcolor: "background.paper",
  borderBottom: 1,
  borderColor: "divider",
  height: 64,
});

export const getDayCellSx = (width: number, day: Date): SxProps<Theme> => ({
  width,
  flexShrink: 0,
  textAlign: "center",
  borderRight: 1,
  borderColor: "divider",
  pt: 0.8,
  bgcolor:
    day.getDay() === 0 || day.getDay() === 6 ? "action.hover" : "transparent",
});
