import { useEffect, useMemo, useState } from "react";
import { PanelLayout } from "@app/layouts/components";
import { Sidebar, Header } from "@app/layouts/mainLayout/components";
import type { Project } from "@/features/projects/types";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useProjects } from "@/features/projects/hooks";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@app/store";
import { setActiveProjectId } from "@features/projects/store";
import { ROUTES } from "@shared/constants/routes";
import { RouteTransition } from "@app/routes/RouteTransition";

const MainLayout = () => {
  const { lang } = useLanguage();
  const isRtl = lang === "fa";
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const persistedProjectId = useSelector(
    (state: RootState) => state.activeProject.activeProjectId,
  );
  const { data, isLoading: projectsLoading } = useProjects();
  const projects = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data],
  );
  const projectIdFromPath = location.pathname.match(/^\/projects\/([^/]+)/)?.[1];
  const routeProjectExists = projects.some(
    (project) => project.id === projectIdFromPath,
  );
  const persistedProjectExists = projects.some(
    (project) => project.id === persistedProjectId,
  );
  const activeProjectId = routeProjectExists
    ? projectIdFromPath
    : persistedProjectExists
      ? persistedProjectId
      : projects[0]?.id ?? null;
  const activeProject = projects.find(
    (project) => project.id === activeProjectId,
  ) ?? null;

  useEffect(() => {
    if (activeProjectId && activeProjectId !== persistedProjectId) {
      dispatch(setActiveProjectId(activeProjectId));
    }
  }, [activeProjectId, dispatch, persistedProjectId]);

  useEffect(() => {
    if (location.pathname !== ROUTES.PROJECTS || projectsLoading) return;
    navigate(
      activeProjectId
        ? ROUTES.PROJECT_DASHBOARD(activeProjectId)
        : ROUTES.PROJECT_LIST,
      { replace: true },
    );
  }, [activeProjectId, location.pathname, navigate, projectsLoading]);

  const selectProject = (id: string) => {
    dispatch(setActiveProjectId(id));
    navigate(ROUTES.PROJECT_DASHBOARD(id));
  };

  return (
    <PanelLayout
      isRtl={isRtl}
      mobileMenuOpen={mobileMenuOpen}
      setMobileMenuOpen={setMobileMenuOpen}
      sidebar={
        <Sidebar
          sidebarCollapsed={sidebarCollapsed}
          toggleSidebarCollapse={() => setSidebarCollapsed((v) => !v)}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          isRtl={isRtl}
          projects={projects}
          currentProjectId={activeProject?.id || ""}
          selectProject={selectProject}
          activeProj={activeProject as Project | null}
        />
      }
      header={
        <Header
          isRtl={isRtl}
          activeProj={activeProject as Project | null}
          setMobileMenuOpen={setMobileMenuOpen}
          onCreateTicketClick={() => {
            if (activeProjectId) navigate(ROUTES.PROJECT_BACKLOG(activeProjectId));
          }}
        />
      }
    >
      <RouteTransition />
    </PanelLayout>
  );
};

export default MainLayout;
