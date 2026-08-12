import React from "react";

import { Box } from "@mui/material";

import type { Project } from "@features/projects";

import { HEADER_HEIGHT } from "../../..";
import { Breadcrumb } from "./Breadcrumb";
import { HeaderActions } from "./HeaderActions";

interface HeaderProps {
  isRtl: boolean;
  activeProj: Project | null;
  setMobileMenuOpen: (open: boolean) => void;
  onCreateTicketClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isRtl,
  activeProj,
  setMobileMenuOpen,
  onCreateTicketClick,
}) => (
  <Box
    component="header"
    sx={{
      height: HEADER_HEIGHT,
      borderBottom: 1,
      borderColor: (theme) => theme.glass.border,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2,
      px: { xs: 1.5, sm: 2, md: 3 },
      flexShrink: 0,
      bgcolor: "background.glassHeavy",
      backgroundImage:
        "linear-gradient(110deg, rgba(255,255,255,.10), transparent 42%)",
      backdropFilter: (theme) => theme.glass.blur,
      WebkitBackdropFilter: (theme) => theme.glass.blur,
      boxShadow: (theme) => theme.glass.highlight,
      transition: "background-color 200ms ease, border-color 200ms ease",
    }}
  >
    <Breadcrumb
      isRtl={isRtl}
      activeProject={activeProj}
      onOpenMobileMenu={() => setMobileMenuOpen(true)}
    />

    <HeaderActions
      isRtl={isRtl}
      projectId={activeProj?.id}
      onCreateTask={onCreateTicketClick}
    />
  </Box>
);
