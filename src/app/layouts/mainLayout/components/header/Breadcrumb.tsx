import React from "react";
import { useTranslation } from "react-i18next";
import { Box, Chip, IconButton, Typography } from "@mui/material";
import { ChevronRight, Menu } from "lucide-react";
import { NAMESPACES } from "@app/i18n";
import type { Project } from "@/features/projects/types";
import { ProjectRoleBadge } from "@features/members/components";
import { useProjectAuthorization } from "@features/members/hooks";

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
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        minWidth: 0,
        flex: 1,
        justifyContent: "flex-start",
      }}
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

      <Chip
        label={t("breadcrumb.uncategorized")}
        size="small"
        sx={{
          display: { xs: "none", sm: "inline-flex" },
          fontWeight: "bold",
          fontSize: "0.7rem",
          height: 22,
          bgcolor: "action.hover",
          color: "text.secondary",
          border: 1,
          borderColor: "divider",
          flexShrink: 0,
        }}
      />

      <ChevronRight
        size={14}
        style={{
          color: "var(--Mui-palette-text-secondary)",
          transform: isRtl ? "rotate(0deg)" : "rotate(180deg)",
          flexShrink: 0,
        }}
      />

      <Typography
        variant="body2"
        sx={{
          fontWeight: 800,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          maxWidth: { xs: 120, sm: "none" },
          color: "text.primary",
        }}
      >
        {activeProject?.name || t("breadcrumb.projectNotSpecified")}
      </Typography>
      <Box sx={{ display: { xs: "none", sm: "block" }, flexShrink: 0 }}>
        <ProjectRoleBadge role={authorization.role} />
      </Box>
      <Box sx={{ display: { xs: "block", sm: "none" }, flexShrink: 0 }}>
        <ProjectRoleBadge role={authorization.role} compact />
      </Box>
      {activeProject && (
        <Chip
          label={(activeProject.stats?.openTasks ?? 0) > 12 ? (isRtl ? "نیازمند توجه" : "At risk") : (isRtl ? "در مسیر" : "On track")}
          size="small"
          color={(activeProject.stats?.openTasks ?? 0) > 12 ? "warning" : "success"}
          variant="outlined"
          sx={{ display: { xs: "none", lg: "inline-flex" }, height: 23, fontSize: 10, fontWeight: 800, ms: .75 }}
        />
      )}
    </Box>
  );
};

export default Breadcrumb;
