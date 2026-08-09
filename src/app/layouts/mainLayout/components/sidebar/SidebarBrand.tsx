import React from "react";

import { Box, IconButton, Stack, Typography } from "@mui/material";
import { X } from "lucide-react";

import { HEADER_HEIGHT } from "../../..";
import { BrandMark } from "@shared/components";
import { componentStyles } from "./SidebarBrand.styles";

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
      <BrandMark size={34} sx={componentStyles.root} />
      {!isCollapsed && (
        <Stack spacing={0.2} sx={componentStyles.sidebarBrandSection}>
          <Typography variant="body2" sx={componentStyles.description}>
            {workspaceTitle}
          </Typography>
          <Typography variant="caption" sx={componentStyles.descriptionText}>
            {workspaceSubtitle}
          </Typography>
        </Stack>
      )}
    </Stack>

    {isMobileOpen && (
      <IconButton
        id="mobile-close-sidebar-btn"
        onClick={onMobileClose}
        sx={componentStyles.iconAction}
        size="small"
      >
        <X size={16} />
      </IconButton>
    )}
  </Box>
);

export default SidebarBrand;
