import React, { useState } from "react";

import { Box } from "@mui/material";

import { VirtualScrollProvider } from "@shared/components";

import { MobileOverlay } from "./MobileOverlay";
import { componentStyles } from "./PanelLayout.styles";

interface PanelLayoutProps {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
  isRtl: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const PanelLayout: React.FC<PanelLayoutProps> = ({
  sidebar,
  header,
  children,
  isRtl,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const [scrollParent, setScrollParent] = useState<HTMLElement | null>(null);

  return (
    <VirtualScrollProvider scrollParent={scrollParent}>
      <Box dir={isRtl ? "rtl" : "ltr"} sx={componentStyles.root}>
        <MobileOverlay
          visible={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        {sidebar}

        <Box sx={componentStyles.verticalLayout}>
          <Box
            ref={setScrollParent}
            component="main"
            sx={componentStyles.mainContainer}
          >
            <Box sx={componentStyles.stickyHeader}>{header}</Box>
            <Box sx={componentStyles.content}>{children}</Box>
          </Box>
        </Box>
      </Box>
    </VirtualScrollProvider>
  );
};
