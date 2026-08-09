import React, { type ReactNode } from "react";

import { Box, InputAdornment, TextField, type SxProps } from "@mui/material";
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
  InputProps,
  ...props
}: IconTextFieldProps) => {
  return (
    <Box sx={{ ...rootSx }}>
      <TextField
        sx={{
          ...sx,
          "& .MuiInputBase-root": {
            minHeight: 50,
            borderRadius: 2.75,
            bgcolor: "background.input",
            px: 1.75,
            gap: 1.25,
            transition: "background-color 180ms ease, box-shadow 180ms ease",
            "&:hover": { bgcolor: "background.inputFocused" },
            "&.Mui-focused": {
              bgcolor: "background.inputFocused",
              boxShadow: (theme) => `0 0 0 4px ${theme.palette.primary.main}18`,
            },
          },
          "& .MuiInputBase-input": {
            px: "0 !important",
            py: 1.5,
            fontSize: 13.5,
            fontWeight: 600,
            "&::placeholder": {
              color: "text.disabled",
              opacity: 0.82,
              fontWeight: 500,
            },
          },
          "& .MuiInputAdornment-root": {
            color: "text.disabled",
            mx: 0,
            flexShrink: 0,
            "& svg": { width: 18, height: 18 },
          },
          "& .MuiInputLabel-root": { fontWeight: 700, fontSize: 13 },
        }}
        {...props}
        InputProps={{
          ...InputProps,
          startAdornment: (
            <InputAdornment position="start" sx={iconSx}>
              {icon}
            </InputAdornment>
          ),
        }}
        fullWidth
        size="small"
        variant="outlined"
      />
    </Box>
  );
};
