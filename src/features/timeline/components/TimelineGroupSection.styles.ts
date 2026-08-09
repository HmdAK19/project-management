import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  title: { px: 2 },
  count: { height: 20 },
} satisfies Record<string, SxProps<Theme>>;
export const getGroupHeaderSx = (
  timelineWidth: number,
  sidebarWidth: number,
): SxProps<Theme> => ({
  display: "grid",
  gridTemplateColumns: `${sidebarWidth}px ${timelineWidth}px`,
  height: 42,
  bgcolor: "action.hover",
  borderBottom: 1,
  borderColor: "divider",
});
