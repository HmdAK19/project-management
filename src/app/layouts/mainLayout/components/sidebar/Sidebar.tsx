import React, { useMemo } from "react";

import { Box, Tooltip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

import { useProjectAuthorization } from "@features/members";
import type { Project } from "@features/projects/types";
import { ROUTES } from "@shared/constants";

import { SIDEBAR_WIDTH_COLLAPSED, SIDEBAR_WIDTH_EXPANDED } from "../../..";
import { NAMESPACES } from "../../../../i18n";
import { CollapseToggle } from "./CollapseToggle";
import { NAV_ITEMS, NAV_SECTION_LABEL_KEY } from "./navigationConfig";
import { ProjectSwitcher } from "./ProjectSwitcher";
import { SidebarBrand } from "./SidebarBrand";

interface SidebarProps {
  sidebarCollapsed: boolean;
  toggleSidebarCollapse: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  isRtl: boolean;
  projects: Project[];
  currentProjectId: string;
  selectProject: (id: string) => void;
  activeProj: Project | null;
}

const navButtonBase = {
  borderRadius: 2,
  gap: 2,
  px: 2,
  py: 1.5,
  minHeight: 42,
  transition: "all 200ms ease",
  "& .MuiSvgIcon-root": {
    fontSize: "1.15rem",
    transition: "all 200ms ease",
  },
  "&:hover": { bgcolor: "action.hover", transform: "translateX(2px)" },
};

const navButtonActive = {
  bgcolor: "primary.lighter",
  color: "primary.main",
  "& .MuiSvgIcon-root": {
    color: "primary.main",
  },
  "&:hover": {
    bgcolor: "action.selected",
  },
};

const navButtonCollapsed = {
  borderRadius: 2,
  justifyContent: "center",
  px: 0,
  mx: "auto",
  width: 40,
  height: 40,
};

export const Sidebar: React.FC<SidebarProps> = ({
  sidebarCollapsed,
  toggleSidebarCollapse,
  mobileMenuOpen,
  setMobileMenuOpen,
  isRtl,
  projects,
  currentProjectId,
  selectProject,
  activeProj,
}) => {
  const { t } = useTranslation(NAMESPACES.layout);
  const isNavCollapsed = sidebarCollapsed && !mobileMenuOpen;
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const location = useLocation();
  const authorization = useProjectAuthorization(currentProjectId);

  const handleNavigate = () => {
    closeMobileMenu();
  };

  // Build section groups so we can render them in order
  const sections = useMemo(() => {
    const map = new Map<string, typeof NAV_ITEMS>();
    const visibleItems = currentProjectId
      ? NAV_ITEMS
      : NAV_ITEMS.filter((item) => item.id === "sidebar-nav-projects");
    for (const item of visibleItems) {
      const arr = map.get(item.section) ?? [];
      arr.push(item);
      map.set(item.section, arr);
    }
    return map;
  }, [currentProjectId]);

  return (
    <Box
      component="aside"
      id="main-sidebar-aside"
      sx={{
        display: mobileMenuOpen ? "flex" : { xs: "none", md: "flex" },
        flexDirection: "column",
        flexShrink: 0,
        position: mobileMenuOpen ? "fixed" : "relative",
        zIndex: mobileMenuOpen ? 1200 : "auto",
        top: 0,
        bottom: 0,
        [mobileMenuOpen && isRtl ? "right" : "left"]: 0,
        width: isNavCollapsed
          ? SIDEBAR_WIDTH_COLLAPSED
          : SIDEBAR_WIDTH_EXPANDED,
        transition:
          "width 300ms cubic-bezier(0.4, 0, 0.2, 1), background-color 200ms ease, border-color 200ms ease",
        borderLeft: isRtl ? 1 : 0,
        borderRight: !isRtl ? 1 : 0,
        borderColor: (theme) => theme.glass.border,
        bgcolor: "background.sidebar",
        backgroundImage:
          "linear-gradient(160deg, rgba(255,255,255,.10), transparent 46%)",
        backdropFilter: (theme) => theme.glass.blur,
        WebkitBackdropFilter: (theme) => theme.glass.blur,
        color: "text.primary",
        boxShadow: (theme) =>
          mobileMenuOpen ? theme.glass.shadowHover : theme.glass.highlight,
        height: "100%",
      }}
    >
      <CollapseToggle
        isCollapsed={sidebarCollapsed}
        isRtl={isRtl}
        expandTitle={t("sidebar.expand")}
        collapseTitle={t("sidebar.collapse")}
        onToggle={toggleSidebarCollapse}
      />

      <SidebarBrand
        isCollapsed={isNavCollapsed}
        isMobileOpen={mobileMenuOpen}
        onMobileClose={closeMobileMenu}
        workspaceTitle={t("brand.workspaceTitle")}
        workspaceSubtitle={t("brand.workspaceSub")}
      />

      <ProjectSwitcher
        isCollapsed={isNavCollapsed}
        isRtl={isRtl}
        projects={projects}
        currentProjectId={currentProjectId}
        activeProject={activeProj}
        activeProjectLabel={t("sidebar.activeProject")}
        onSelectProject={selectProject}
        onAfterSelect={closeMobileMenu}
      />

      <Box
        component="nav"
        id="sidebar-nav"
        sx={{
          flex: 1,
          px: isNavCollapsed ? 1 : 1.25,
          py: 1.5,
          display: "flex",
          flexDirection: "column",
          gap: 0.25,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {Array.from(sections.entries()).map(([sectionKey, items]) => (
          <Box key={sectionKey} sx={{ mb: sectionKey === "reports" ? 2 : 0 }}>
            {!isNavCollapsed && (
              <Typography
                variant="caption"
                sx={{
                  px: 2,
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "text.secondary",
                  letterSpacing: "0.08em",
                  mb: 1,
                  mt: sectionKey === "reports" ? 1.5 : 0,
                  display: "block",
                }}
              >
                {t(
                  `sidebar.${NAV_SECTION_LABEL_KEY[sectionKey as keyof typeof NAV_SECTION_LABEL_KEY]}`,
                )}
              </Typography>
            )}

            {items
              .filter((item) => {
                if (item.id === "sidebar-nav-teams")
                  return authorization.can("member.manage");
                if (item.id === "sidebar-nav-settings")
                  return authorization.can("project.update");
                return true;
              })
              .map((item) => {
                const projectPathByNavId: Record<string, string> =
                  currentProjectId
                    ? {
                        "sidebar-nav-dashboard":
                          ROUTES.PROJECT_DASHBOARD(currentProjectId),
                        "sidebar-nav-analytics":
                          ROUTES.PROJECT_ANALYTICS(currentProjectId),
                        "sidebar-nav-settings":
                          ROUTES.PROJECT_SETTINGS(currentProjectId),
                        "sidebar-nav-board":
                          ROUTES.PROJECT_BOARDS(currentProjectId),
                        "sidebar-nav-sprints":
                          ROUTES.PROJECT_SPRINTS(currentProjectId),
                        "sidebar-nav-backlog":
                          ROUTES.PROJECT_BACKLOG(currentProjectId),
                        "sidebar-nav-timeline":
                          ROUTES.PROJECT_TIMELINE(currentProjectId),
                        "sidebar-nav-list":
                          ROUTES.PROJECT_ISSUES(currentProjectId),
                        "sidebar-nav-teams":
                          ROUTES.PROJECT_MEMBERS(currentProjectId),
                        "sidebar-nav-activity":
                          ROUTES.PROJECT_ACTIVITY(currentProjectId),
                        "sidebar-nav-wiki":
                          ROUTES.PROJECT_DOCUMENTS(currentProjectId),
                      }
                    : {};
                const itemPath = projectPathByNavId[item.id] ?? item.path;
                const isActive = itemPath
                  ? item.id === "sidebar-nav-board" ||
                    item.id === "sidebar-nav-sprints" ||
                    item.id === "sidebar-nav-backlog" ||
                    item.id === "sidebar-nav-timeline" ||
                    item.id === "sidebar-nav-list" ||
                    item.id === "sidebar-nav-teams" ||
                    item.id === "sidebar-nav-activity" ||
                    item.id === "sidebar-nav-wiki"
                    ? location.pathname.startsWith(itemPath)
                    : location.pathname === itemPath
                  : false;

                const button = (
                  <Box
                    key={item.id}
                    component={Link}
                    to={itemPath}
                    onClick={() => handleNavigate()}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      textDecoration: "none",
                      color: "inherit",
                      ...(isNavCollapsed ? navButtonCollapsed : navButtonBase),
                      ...(isActive ? navButtonActive : {}),
                      ...(isNavCollapsed && isActive
                        ? {
                            bgcolor: "action.selected",
                            color: "primary.main",
                            width: 40,
                            height: 40,
                          }
                        : {}),
                    }}
                  >
                    <item.Icon size={20} />
                    {!isNavCollapsed && (
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: isActive ? 700 : 500,
                          fontSize: "0.82rem",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {t(`sidebar.nav.${item.translationKey}`)}
                      </Typography>
                    )}
                  </Box>
                );

                // Wrap collapsed items in a Tooltip so the label is still accessible
                if (isNavCollapsed) {
                  return (
                    <Tooltip
                      key={item.id}
                      title={t(`sidebar.nav.${item.translationKey}`)}
                      placement={isRtl ? "left" : "right"}
                      arrow
                    >
                      {button}
                    </Tooltip>
                  );
                }

                return button;
              })}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
