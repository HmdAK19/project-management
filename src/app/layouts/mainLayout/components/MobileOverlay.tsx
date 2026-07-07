import React from "react";
import { Box } from "@mui/material";

interface MobileOverlayProps {
  visible: boolean;
  onClose: () => void;
}

// Previously this was an inline `{mobileMenuOpen && <Box .../>}` block sitting
// in the middle of Layout's JSX. Naming it makes the "click outside to close
// the mobile sidebar" behavior self-documenting and independently testable.
export const MobileOverlay: React.FC<MobileOverlayProps> = ({
  visible,
  onClose,
}) => {
  if (!visible) return null;

  return (
    <Box
      onClick={onClose}
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: "background.overlay",
        backdropFilter: "blur(2px)",
        zIndex: 40,
        display: { md: "none" },
        transition: "opacity 300ms",
      }}
    />
  );
};

export default MobileOverlay;
