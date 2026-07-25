import React from "react";
import { Box } from "@mui/material";
import { MobileOverlay } from "@app/layouts/mainLayout/components/MobileOverlay";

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
}) => (
  <Box
    dir={isRtl ? "rtl" : "ltr"}
    sx={{
      height: "var(--full-height)",
      width: "100%",
      display: "flex",
      overflow: "hidden",
      transition: "background-color 200ms, color 200ms",
      bgcolor: "background.default",
      color: "text.primary",
      backgroundImage: (theme) =>
        theme.palette.mode === "dark"
          ? "radial-gradient(circle at 78% -10%, rgba(56,139,255,.09), transparent 34%)"
          : "radial-gradient(circle at 78% -10%, rgba(0,82,204,.07), transparent 35%)",
    }}
  >
    <MobileOverlay
      visible={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
    />

    {sidebar}

    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        overflow: "hidden",
        bgcolor: "transparent",
      }}
    >
      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          overflowY: "auto",
          overflowX: "hidden",
          display: "flex",
          flexDirection: "column",
          transition: "all 300ms",
        }}
      >
        {/* Header is rendered sticky inside the scroll area so its frosted-glass
            backdrop-filter actually has content scrolling beneath it to blur. */}
        <Box sx={{ position: "sticky", top: 0, zIndex: 1100, flexShrink: 0 }}>
          {header}
        </Box>
        <Box
          sx={{
            px: { xs: 1.5, sm: 2.5, md: 3.5, xl: 5 },
            py: { xs: 2, md: 3.5 },
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  </Box>
);

export default PanelLayout;
