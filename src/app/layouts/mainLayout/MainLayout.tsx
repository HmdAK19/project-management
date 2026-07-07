import { useState } from "react";
import { PanelLayout } from "@app/layouts/components";
import { Sidebar, Header } from "@app/layouts/mainLayout/components";
import type { Project } from "@/features/projects/types";
import type { User } from "@/features/users/types";
import { Outlet } from "react-router-dom";
import { useLanguage } from "@/shared/hooks/useLanguage";

const MainLayout = () => {
  const { lang } = useLanguage();
  const isRtl = lang === "fa";
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(0);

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
          projects={[]}
          currentProjectId={"0"}
          selectProject={() => {}}
          activeProj={{} as Project}
          onLogout={() => console.log("logout")}
        />
      }
      header={
        <Header
          isRtl={isRtl}
          activeProj={{} as Project}
          activeUser={{} as User}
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
