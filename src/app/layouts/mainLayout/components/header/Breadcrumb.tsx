import React from "react";

import { Box, Chip, IconButton, Typography } from "@mui/material";
import { ChevronRight, Menu } from "lucide-react";
import { useTranslation } from "react-i18next";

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

  return (
    <Box sx={componentStyles.root}>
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

      <Chip
        label={t("breadcrumb.uncategorized")}
        size="small"
        sx={componentStyles.categoryBadge}
      />

      <ChevronRight
        size={14}
        style={{
          color: "var(--Mui-palette-text-secondary)",
          transform: isRtl ? "rotate(0deg)" : "rotate(180deg)",
          flexShrink: 0,
        }}
      />

      <Typography variant="body2" sx={componentStyles.projectName}>
        {activeProject?.name || t("breadcrumb.projectNotSpecified")}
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
