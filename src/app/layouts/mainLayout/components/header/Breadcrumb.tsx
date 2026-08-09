import React from "react";

import { Box, Chip, IconButton, Typography } from "@mui/material";
import { ChevronRight, Menu } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useCurrentPageTitle } from "@app/metadata";
import { ProjectRoleBadge } from "@features/members";
import { useProjectAuthorization } from "@features/members";
import type { Project } from "@features/projects";

import { NAMESPACES } from "../../../../i18n";
import { componentStyles } from "./Breadcrumb.styles";

interface BreadcrumbProps {
  isRtl: boolean;
  activeProject: Project | null;
  onOpenMobileMenu: () => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  isRtl,
  activeProject,
  onOpenMobileMenu,
}) => {
  const { t } = useTranslation(NAMESPACES.layout);
  const authorization = useProjectAuthorization(activeProject?.id ?? "");
  const pageTitle = useCurrentPageTitle();

  return (
    <Box
      component="nav"
      aria-label={t("breadcrumb.ariaLabel")}
      sx={componentStyles.root}
    >
      <IconButton
        id="mobile-sidebar-trigger-btn"
        onClick={onOpenMobileMenu}
        title={t("header.navMenu")}
        sx={{
          display: { md: "none" },
          color: "text.secondary",
          mx: isRtl ? 0 : 1,
        }}
      >
        <Menu size={18} />
      </IconButton>

      <Typography variant="body2" sx={componentStyles.projectName}>
        {activeProject?.name || t("breadcrumb.projectNotSpecified")}
      </Typography>

      <ChevronRight
        aria-hidden="true"
        size={14}
        style={{
          color: "var(--Mui-palette-text-secondary)",
          transform: isRtl ? "rotate(180deg)" : "none",
          flexShrink: 0,
        }}
      />

      <Typography
        variant="body2"
        aria-current="page"
        sx={componentStyles.pageName}
      >
        {pageTitle}
      </Typography>
      <Box sx={componentStyles.projectNameContainer}>
        <ProjectRoleBadge role={authorization.role} />
      </Box>
      <Box sx={componentStyles.mobileBreadcrumbs}>
        <ProjectRoleBadge role={authorization.role} compact />
      </Box>
      {activeProject && (
        <Chip
          label={
            (activeProject.stats?.openTasks ?? 0) > 12
              ? isRtl
                ? "نیازمند توجه"
                : "At risk"
              : isRtl
                ? "در مسیر"
                : "On track"
          }
          size="small"
          color={
            (activeProject.stats?.openTasks ?? 0) > 12 ? "warning" : "success"
          }
          variant="outlined"
          sx={componentStyles.statusBadge}
        />
      )}
    </Box>
  );
};
