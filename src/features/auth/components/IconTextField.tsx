import React, { type ReactNode } from "react";
import { Box, TextField, type SxProps } from "@mui/material";
import type { TextFieldProps } from "@mui/material/TextField";

type IconTextFieldProps = TextFieldProps & {
  icon: ReactNode;
  rootSx?: SxProps;
  iconSx?: SxProps;
};

export const IconTextField: React.FC<IconTextFieldProps> = ({
  icon,
  rootSx,
  iconSx,
  sx,
  ...props
}: IconTextFieldProps) => {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-end", ...rootSx }}>
      <Box sx={{ mr: 1, mb: 0.5, display: "flex", ...iconSx }}>{icon}</Box>
      <TextField sx={sx} {...props} fullWidth size="small" />
    </Box>
  );
};
