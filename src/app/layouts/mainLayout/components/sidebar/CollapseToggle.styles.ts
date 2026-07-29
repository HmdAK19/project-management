import type { SxProps, Theme } from "@mui/material";

export const collapseToggleStyles = (isRtl: boolean): SxProps<Theme> => ({
  display: { xs: "none", md: "flex" },
  position: "absolute",
  top: 20,
  zIndex: 1300,
  width: 24,
  height: 24,
  borderRadius: "50%",
  border: 1,
  borderColor: "divider",
  bgcolor: "background.paper",
  color: "text.secondary",
  boxShadow: 1,
  left: isRtl ? -12 : "auto",
  right: isRtl ? "auto" : -12,
  "&:hover": {
    bgcolor: "action.hover",
    color: "text.primary",
  },
});
