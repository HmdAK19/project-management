import React from "react";
import { Box, Typography } from "@mui/material";
import { Check, ShieldAlert } from "lucide-react";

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
      <Icon size={14} style={{ flexShrink: 0 }} className={!isError ? "animate-bounce" : undefined} />
      <Typography variant="caption" sx={{ fontWeight: 700 }}>
        {message}
      </Typography>
    </Box>
  );
};
