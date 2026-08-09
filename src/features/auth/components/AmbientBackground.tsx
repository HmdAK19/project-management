import React from "react";

import { Box } from "@mui/material";

import { componentStyles } from "./AmbientBackground.styles";

export const AmbientBackground: React.FC = () => (
  <>
    <Box sx={componentStyles.topLeftGlow} />
    <Box sx={componentStyles.bottomRightGlow} />
  </>
);
