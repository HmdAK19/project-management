import React from "react";
import { Box } from "@mui/material";
import { HEADER_HEIGHT } from "@app/layouts/mainLayout/constants";
import { Breadcrumb } from "./Breadcrumb";
import { HeaderActions } from "./HeaderActions";
import type { Project } from "@/features/projects/types";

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
      borderColor: "divider",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2,
      px: { xs: 1.5, sm: 2, md: 3 },
      flexShrink: 0,
      bgcolor: "background.glassHeavy",
      backdropFilter: "blur(18px) saturate(140%)",
      WebkitBackdropFilter: "blur(18px) saturate(140%)",
      boxShadow: (theme) =>
        theme.palette.mode === "dark"
          ? "0 8px 30px rgba(0,0,0,.12)"
          : "0 8px 30px rgba(15,23,42,.035)",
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

export default Header;
