import React from "react";

import { Box, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./LoginNotice.styles";

interface LoginNoticeProps {
  onButtonClick: () => void;
  isLogin: boolean;
}

export const LoginNotice: React.FC<LoginNoticeProps> = ({
  onButtonClick,
  isLogin,
}) => {
  const { t } = useTranslation(NAMESPACES.auth);
  return (
    <Box sx={componentStyles.root}>
      <Button
        variant="text"
        onClick={onButtonClick}
        sx={componentStyles.signUpPromptButton}
        fullWidth
      >
        {isLogin ? t("content.signUpPrompt") : t("content.signInPrompt")}
      </Button>
    </Box>
  );
};
