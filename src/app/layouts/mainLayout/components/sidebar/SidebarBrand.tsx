import React from "react";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import { X } from "lucide-react";
import { HEADER_HEIGHT } from "@app/layouts/mainLayout/constants";

interface SidebarBrandProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onMobileClose: () => void;
  workspaceTitle: string;
  workspaceSubtitle: string;
}

export const SidebarBrand: React.FC<SidebarBrandProps> = ({
  isCollapsed,
  isMobileOpen,
  onMobileClose,
  workspaceTitle,
  workspaceSubtitle,
}) => (
  <Box
    id="sidebar-brand-container"
    sx={{
      px: 2,
      // Keep the brand row exactly the same height as the header so the
      // top edges of the sidebar and the main content align visually.
      height: HEADER_HEIGHT,
      borderBottom: 1,
      borderColor: "divider",
      display: "flex",
      alignItems: "center",
      justifyContent: isCollapsed ? "center" : "space-between",
      flexShrink: 0,
    }}
  >
    <Stack
      direction="row"
      spacing={1.5}
      sx={{ alignItems: "center", minWidth: 0, mx: isCollapsed ? "auto" : 0 }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 2.25,
          background: "linear-gradient(145deg, #0B63E5 0%, #635BFF 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          color: "#ffffff",
          boxShadow: "0 8px 20px rgba(0, 82, 204, 0.28)",
          fontFamily: "Inter, system-ui",
          flexShrink: 0,
        }}
      >
        J
      </Box>
      {!isCollapsed && (
        <Stack spacing={0.2} sx={{ minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{ fontWeight: 900, wordBreak: "break-all", lineHeight: 1.1 }}
          >
            {workspaceTitle}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontSize: "9px",
              fontWeight: "bold",
              color: "primary.main",
              textTransform: "uppercase",
            }}
          >
            {workspaceSubtitle}
          </Typography>
        </Stack>
      )}
    </Stack>

    {isMobileOpen && (
      <IconButton
        id="mobile-close-sidebar-btn"
        onClick={onMobileClose}
        sx={{ display: { md: "none" } }}
        size="small"
      >
        <X size={16} />
      </IconButton>
    )}
  </Box>
);

export default SidebarBrand;
