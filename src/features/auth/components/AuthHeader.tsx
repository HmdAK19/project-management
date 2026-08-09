import React from "react";

import { Box, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { BrandMark } from "@shared/components";

import { componentStyles } from "./AuthHeader.styles";

export const AuthHeader: React.FC = () => {
  const { t } = useTranslation(NAMESPACES.auth);

  return (
    <Box sx={componentStyles.root}>
      <Stack direction="row" spacing={2} sx={componentStyles.content}>
        <BrandMark size={52} sx={componentStyles.logo} />
        <Box>
          <Typography variant="subtitle1" sx={componentStyles.title}>
            {t("brand.title")}
          </Typography>
          <Typography variant="caption" sx={componentStyles.subtitle}>
            {t("brand.subtitle")}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};
