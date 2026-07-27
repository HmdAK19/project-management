import React from "react";
import { Box, Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

interface LoginNoticeProps {
  onButtonClick: () => void;
  isLogin: boolean;
}

export const LoginNotice: React.FC<LoginNoticeProps> = ({ onButtonClick, isLogin }) => {
 const { t } = useTranslation(NAMESPACES.auth);
 return (
  <Box
    sx={{
      bgcolor: (theme) => theme.palette.mode === "dark"
        ? "rgba(59,130,246,.12)"
        : "rgba(37,99,235,.07)",
      border: 1,
      borderColor: (theme) => theme.palette.mode === "dark"
        ? "rgba(96,165,250,.3)"
        : "rgba(37,99,235,.2)",
      borderRadius: 2.75,
      display: "flex",
      alignItems: "flex-start",
      mb: 0,
    }}
  >
    <Button
      variant="text"
      onClick={onButtonClick}
      sx={{
        color: (theme) => theme.palette.mode === "dark" ? "#BFDBFE" : "#1D4ED8",
        fontWeight: 800,
        minHeight: 44,
        "&:hover": {
          bgcolor: (theme) => theme.palette.mode === "dark"
            ? "rgba(59,130,246,.18)"
            : "rgba(37,99,235,.1)",
          color: (theme) => theme.palette.mode === "dark" ? "#DBEAFE" : "#1E40AF",
        },
        borderRadius: 2.75,
      }}
      fullWidth
    >
      {isLogin ? t("content.signUpPrompt") : t("content.signInPrompt")}
    </Button>
  </Box>
 );
};
