import React from "react";

import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./BurndownPreview.styles";

export const BurndownPreview: React.FC = () => {
  const { t } = useTranslation(NAMESPACES.auth);

  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.verticalLayout}>
        <Box sx={componentStyles.splitContentRow}>
          <Typography variant="caption" sx={componentStyles.helperText}>
            {t("showcase.chart.title")}
          </Typography>
          <Typography variant="caption" sx={componentStyles.descriptionText}>
            {t("showcase.chart.optimal")}
          </Typography>
        </Box>

        <svg viewBox="0 0 100 35" width="100%" height="80%" overflow="visible">
          <line
            x1="0"
            y1="5"
            x2="100"
            y2="30"
            stroke="#cbd5e1"
            strokeWidth="0.5"
            strokeDasharray="2 2"
            opacity="0.3"
          />
          <path
            d="M 0 5 L 14 6 L 28 12 L 42 16 L 56 12 L 70 19 L 84 26 L 100 29"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 56 12 L 100 24 M 56 12 L 100 34"
            stroke="#a78bfa"
            strokeWidth="0.3"
            strokeDasharray="1 1"
            opacity="0.6"
          />
        </svg>

        <Box sx={componentStyles.primarySplitContentRow}>
          <Typography
            variant="caption"
            sx={componentStyles.primaryDescriptionText}
          >
            {t("showcase.chart.capacity")}
          </Typography>
          <Typography
            variant="caption"
            sx={componentStyles.secondaryDescriptionText}
          >
            {t("showcase.chart.accuracy", { value: "89.4%" })}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
