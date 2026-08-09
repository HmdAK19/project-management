import React from "react";

import { Box, Stack, Typography } from "@mui/material";
import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { BurndownPreview } from "./BurndownPreview";
import { componentStyles } from "./ShowcasePanel.styles";

export const ShowcasePanel: React.FC = () => {
  const { t } = useTranslation(NAMESPACES.auth);

  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.patternOverlay} />

      <Stack spacing={2} sx={componentStyles.content}>
        <Box sx={componentStyles.badge}>
          <Stack direction="row" spacing={1} sx={componentStyles.badgeContent}>
            <Sparkles size={12} color="#fbbf24" />
            <Typography variant="caption" sx={componentStyles.badgeLabel}>
              {t("showcase.badge")}
            </Typography>
          </Stack>
        </Box>

        <Typography variant="h4" sx={componentStyles.title}>
          {t("showcase.title")}
        </Typography>
        <Typography variant="caption" sx={componentStyles.description}>
          {t("showcase.description")}
        </Typography>
      </Stack>

      <BurndownPreview />

      <Typography variant="caption" sx={componentStyles.footerText}>
        {t("showcase.footer", { year: new Date().getFullYear() })}
      </Typography>
    </Box>
  );
};
