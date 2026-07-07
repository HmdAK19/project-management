import React from "react";
import { Box } from "@mui/material";
import { HEADER_HEIGHT } from "@app/layouts/mainLayout/constants";
import { Breadcrumb } from "./Breadcrumb";
import { HeaderActions } from "./HeaderActions";
import type { Project } from "@/features/projects/types";
import type { User } from "@/features/users/types";

interface HeaderProps {
  isRtl: boolean;
  activeProj: Project | null;
  activeUser: User | null;
  setMobileMenuOpen: (open: boolean) => void;
  onCreateTicketClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isRtl,
  activeProj,
  activeUser,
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
      bgcolor: "background.paper",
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
      activeUser={activeUser}
      onCreateTicketClick={onCreateTicketClick}
    />
  </Box>
);

export default Header;
