import React from "react";

import { Box } from "@mui/material";

import { componentStyles } from "./MobileOverlay.styles";

interface MobileOverlayProps {
  visible: boolean;
  onClose: () => void;
}

export const MobileOverlay: React.FC<MobileOverlayProps> = ({
  visible,
  onClose,
}) => {
  if (!visible) return null;

  return <Box onClick={onClose} sx={componentStyles.root} />;
};
