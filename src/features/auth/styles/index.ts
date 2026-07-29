import type { SxProps, Theme } from "@mui/material";

export const inputBaseStyle: SxProps<Theme> = {
  width: "100%",
  py: 1.3,
  px: 1.75,
  fontSize: "13px",
  fontWeight: 600,
  borderRadius: 2.5,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  color: "text.primary",
  outline: "none",
  transition: "border-color 150ms, box-shadow 150ms",
  "&:focus": {
    borderColor: "primary.main",
    boxShadow: (theme) => `0 0 0 3px ${theme.palette.primary.main}22`,
  },
};

export const inputWithIconStyle = (
  isRtl: boolean,
  hasTrailingAction = false,
): SxProps<Theme> => ({
  ...inputBaseStyle,
  pl: isRtl ? (hasTrailingAction ? 5 : 1.75) : 4.5,
  pr: isRtl ? 4.5 : hasTrailingAction ? 5 : 1.75,
});

export const leadingIconPosition = (isRtl: boolean): SxProps<Theme> => ({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  color: "text.disabled",
  display: "flex",
  alignItems: "center",
  left: isRtl ? "auto" : 14,
  right: isRtl ? 14 : "auto",
  pointerEvents: "none",
});

export const trailingActionPosition = (isRtl: boolean): SxProps<Theme> => ({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  left: isRtl ? 10 : "auto",
  right: isRtl ? "auto" : 10,
});

export const fieldLabelStyle: SxProps<Theme> = {
  fontWeight: 800,
  color: "text.disabled",
  textTransform: "uppercase",
};

export const alertBoxStyle = (color: "error" | "success"): SxProps<Theme> => ({
  p: 1.5,
  bgcolor: `${color}.main`,
  borderRadius: 2.5,
  border: "1px solid",
  borderColor: `${color}.light`,
  color: `${color}.main`,
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  "&": {
    backgroundColor: (theme: Theme) =>
      color === "error"
        ? `${theme.palette.error.main}14`
        : `${theme.palette.success.main}14`,
  },
});
