import { useState } from "react";
import { PanelLayout } from "@app/layouts/components";
import { Sidebar, Header } from "@app/layouts/mainLayout/components";
import type { Project } from "@/features/projects/types";
import type { User } from "@/features/users/types";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useProjects } from "@/features/projects/hooks";

const MainLayout = () => {
  const { lang } = useLanguage();
  const isRtl = lang === "fa";
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { data } = useProjects();
  const projects = data?.pages.flatMap((page) => page.data) ?? [];
  const projectIdFromPath = location.pathname.match(/^\/projects\/([^/]+)/)?.[1];
  const activeProject = projects.find((project) => project.id === projectIdFromPath) ?? null;

  const selectProject = (id: string) => navigate(`/projects/${id}/boards`);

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
          activeUser={null as User | null}
          setMobileMenuOpen={setMobileMenuOpen}
          onCreateTicketClick={() => console.log("create ticket")}
        />
      }
    >
      <Outlet />
    </PanelLayout>
  );
};

export default MainLayout;
