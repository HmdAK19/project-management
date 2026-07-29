import { Box, Typography } from "@mui/material";
import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./SettingsPageHeader.styles";

export const SettingsPageHeader = () => {
  const { t } = useTranslation(NAMESPACES.settings);

  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.titleRow}>
        <Sparkles size={20} color="#7C3AED" />
        <Typography component="h1" variant="h5">
          {t("title")}
        </Typography>
      </Box>
      <Typography
        color="text.secondary"
        variant="body2"
        sx={componentStyles.intro}
      >
        {t("intro")}
      </Typography>
    </Box>
  );
};
