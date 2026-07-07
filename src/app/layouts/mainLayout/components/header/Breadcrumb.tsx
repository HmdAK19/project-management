import React from "react";
import { Box, Chip, IconButton, Typography } from "@mui/material";
import { ChevronRight, Menu } from "lucide-react";
import type { Lang } from "../../types";
import type { Project } from "@/features/projects/types";

interface BreadcrumbProps {
  isRtl: boolean;
  lang: Lang;
  activeProject: Project | null;
  uncategorizedLabel: string;
  projectNotSpecifiedLabel: string;
  onOpenMobileMenu: () => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  isRtl,
  lang,
  activeProject,
  uncategorizedLabel,
  projectNotSpecifiedLabel,
  onOpenMobileMenu,
}) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1,
      minWidth: 0,
      flex: 1,
      // Let the breadcrumb grow to fill available space so actions stay right.
      justifyContent: "flex-start",
    }}
  >
    <IconButton
      id="mobile-sidebar-trigger-btn"
      onClick={onOpenMobileMenu}
      title={lang === "fa" ? "منوی ناوبری" : "Navigation Menu"}
      sx={{
        display: { md: "none" },
        color: "text.secondary",
        // Keep spacing direction-correct instead of relying on mr/ml.
        mx: isRtl ? 0 : 1,
      }}
    >
      <Menu size={18} />
    </IconButton>

    <Chip
      label={uncategorizedLabel}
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

    {/* Chevron separator flips naturally in RTL because the parent is `dir`-scoped. */}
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
      {activeProject?.name || projectNotSpecifiedLabel}
    </Typography>
  </Box>
);

export default Breadcrumb;
