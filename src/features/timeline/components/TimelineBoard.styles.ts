import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    overflow: "auto",
    border: 1,
    borderColor: "divider",
    borderRadius: 3,
    bgcolor: "background.paper",
    position: "relative",
  },
} satisfies Record<string, SxProps<Theme>>;

export const getContentSx = (minWidth: number): SxProps<Theme> => ({
  minWidth,
  position: "relative",
});

export const getTodayMarkerSx = (left: number): SxProps<Theme> => ({
  position: "absolute",
  left,
  top: 0,
  bottom: 0,
  width: 2,
  bgcolor: "primary.main",
  zIndex: 4,
  pointerEvents: "none",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 57,
    left: -4,
    width: 10,
    height: 10,
    borderRadius: "50%",
    bgcolor: "primary.main",
  },
});
