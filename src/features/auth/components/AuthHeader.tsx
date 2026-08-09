import React from "react";

import { Box, Stack, Typography } from "@mui/material";

import { componentStyles } from "./AuthHeader.styles";

export const AuthHeader: React.FC = () => (
  <Box sx={componentStyles.root}>
    <Stack direction="row" spacing={2} sx={componentStyles.content}>
      <Box sx={componentStyles.logo}>J</Box>
      <Box>
        <Typography variant="subtitle1" sx={componentStyles.title}>
          Jira Enterprise Board
        </Typography>
        <Typography variant="caption" sx={componentStyles.subtitle}>
          Identity Guard System
        </Typography>
      </Box>
    </Stack>
  </Box>
);
