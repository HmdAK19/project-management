import React from "react";

import { Box, Stack, Typography } from "@mui/material";
import { Sparkles } from "lucide-react";

import { BurndownPreview } from "./BurndownPreview";
import { componentStyles } from "./ShowcasePanel.styles";

export const ShowcasePanel: React.FC = () => (
  <Box sx={componentStyles.root}>
    <Box sx={componentStyles.patternOverlay} />

    <Stack spacing={2} sx={componentStyles.content}>
      <Box sx={componentStyles.badge}>
        <Stack direction="row" spacing={1} sx={componentStyles.badgeContent}>
          <Sparkles size={12} color="#fbbf24" />
          <Typography variant="caption" sx={componentStyles.badgeLabel}>
            Jira IntelliBoard 2.5
          </Typography>
        </Stack>
      </Box>

      <Typography variant="h4" sx={componentStyles.title}>
        Plan with clarity. Deliver with confidence.
      </Typography>
      <Typography variant="caption" sx={componentStyles.description}>
        One focused workspace for sprint planning, visual collaboration and
        actionable delivery insights.
      </Typography>
    </Stack>

    <BurndownPreview />

    <Typography variant="caption" sx={componentStyles.footerText}>
      © {new Date().getFullYear()} - Developed with high-contrast UI design
      principles.
    </Typography>
  </Box>
);
