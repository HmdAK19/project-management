import React from "react";

import { Box, Typography } from "@mui/material";
import { Check, ShieldAlert } from "lucide-react";

import { componentStyles } from "./FormAlert.styles";

interface FormAlertProps {
  message: string;
  variant: "error" | "success";
}

export const FormAlert: React.FC<FormAlertProps> = ({ message, variant }) => {
  const isError = variant === "error";
  const Icon = isError ? ShieldAlert : Check;

  return (
    <Box
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      sx={{
        p: 1.5,
        borderRadius: 2.5,
        border: "1px solid",
        borderColor: isError ? "error.light" : "success.light",
        color: isError ? "error.main" : "success.main",
        bgcolor: (theme) =>
          `${isError ? theme.palette.error.main : theme.palette.success.main}14`,
        fontSize: "11px",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <Box
        component={Icon}
        size={14}
        sx={componentStyles.icon}
        className={!isError ? "animate-bounce" : undefined}
      />
      <Typography variant="caption" sx={componentStyles.root}>
        {message}
      </Typography>
    </Box>
  );
};
