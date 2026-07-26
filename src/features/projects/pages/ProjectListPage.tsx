import { useMemo, useState } from "react";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { CircleAlert, FolderKanban, ListTodo, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import {
  ProjectActionsMenu,
  ProjectCard,
  ProjectForm,
  ProjectListEmptyState,
  ProjectListHeader,
  ProjectListSkeleton,
  ProjectListToolbar,
  WorkspaceOnboardingEmptyState,
} from "@features/projects/components";
import { useDeleteProject, useProjects } from "@features/projects/hooks";
import {
  filterAndSortProjects,
  getProjectCategories,
  getProjectPortfolioMetrics,
} from "@features/projects/domain";
import type { Project, ProjectSort } from "@features/projects/types";
import {
  ConfirmDialog,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { useAuth } from "@features/auth";
import { ROUTES } from "@shared/constants/routes";
import { useLeaveProject } from "@features/members/hooks";

export default function ProjectListPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, i18n } = useTranslation(NAMESPACES.project);
  const { data, isLoading, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useProjects();
  const deleteProject = useDeleteProject();
  const leaveProject = useLeaveProject();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<ProjectSort>("updated");
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [leavingProject, setLeavingProject] = useState<Project | null>(null);
  const [editingProject, setEditingProject] = useState<Project>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const isRtl = i18n.language === "fa";
  const projects = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data],
  );
  const filteredProjects = useMemo(
    () => filterAndSortProjects(projects, query, category, sort),
    [projects, query, category, sort],
  );
  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const portfolio = useMemo(
    () => getProjectPortfolioMetrics(projects),
    [projects],
  );
  const selectedRole = selectedProject?.members?.find(
    (member) => member.userId === user?.id,
  )?.role;

  const closeMenu = () => {
    setMenuAnchor(null);
    setSelectedProject(null);
  };
  const openCreateForm = () => {
    setEditingProject(undefined);
    setIsFormOpen(true);
  };
  const openProjectMenu = (
    event: React.MouseEvent<HTMLElement>,
    project: Project,
  ) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setSelectedProject(project);
  };
  const editSelectedProject = () => {
    setEditingProject(selectedProject ?? undefined);
    setIsFormOpen(true);
    closeMenu();
  };
  const deleteSelectedProject = () => {
    setDeletingProject(selectedProject);
    closeMenu();
  };
  const manageSelectedTeam = () => { if (selectedProject) navigate(`/projects/${selectedProject.id}/members`); closeMenu(); };

  if (isError) {
    return (
      <Box sx={{ width: "100%", py: 4 }}>
        <ErrorView error={error} title="Could not load projects" action={<Button onClick={() => refetch()}>Try again</Button>} />
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box sx={{ width: "100%", py: { xs: 1, md: 2 } }}>
        <ProjectListSkeleton />
      </Box>
    );
  }

  if (!projects.length) {
    return (
      <Box dir={isRtl ? "rtl" : "ltr"} sx={{ width: "100%", py: { xs: 1, md: 3 } }}>
        <WorkspaceOnboardingEmptyState
          userName={user?.name}
          onCreate={openCreateForm}
        />
        {isFormOpen && (
          <ProjectForm
            onClose={() => setIsFormOpen(false)}
            onCreated={(project) =>
              navigate(ROUTES.PROJECT_DASHBOARD(project.id), { replace: true })
            }
          />
        )}
      </Box>
    );
  }

  return (
    <Box dir={isRtl ? "rtl" : "ltr"} sx={{ width: "100%", py: { xs: 1, md: 2 } }}>
      <ProjectListHeader onCreate={openCreateForm} />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 1.5, mb: 2 }}>{[{ label: "Projects", value: projects.length, icon: <FolderKanban /> }, { label: "People", value: portfolio.members, icon: <Users /> }, { label: "Open work", value: portfolio.open, icon: <ListTodo /> }, { label: "Unassigned", value: portfolio.unassigned, icon: <CircleAlert />, warn: portfolio.unassigned > 0 }].map((metric) => <Card key={metric.label} variant="outlined" sx={{ p: 1.5, borderRadius: 2.5 }}><Stack direction="row" spacing={1.25} alignItems="center" color={metric.warn ? "warning.main" : "primary.main"}>{metric.icon}<Box><Typography variant="h6" lineHeight={1} fontWeight={850}>{metric.value}</Typography><Typography variant="caption" color="text.secondary">{metric.label}</Typography></Box></Stack></Card>)}</Box>
      <ProjectListToolbar projectCount={filteredProjects.length} query={query} onQueryChange={setQuery} category={category} categories={categories} sort={sort} onCategoryChange={setCategory} onSortChange={setSort} />

      {filteredProjects.length === 0 ? (
        <ProjectListEmptyState hasQuery={Boolean(query)} onCreate={openCreateForm} />
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(auto-fill, minmax(300px, 1fr))",
            },
            gap: 2,
          }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              isRtl={isRtl}
              project={project}
              hasActions={project.members?.some(
                (member) => member.userId === user?.id && member.role !== "VIEWER",
              ) ?? false}
              canManageTeam={project.members?.some(
                (member) => member.userId === user?.id && (member.role === "OWNER" || member.role === "ADMIN"),
              ) ?? false}
              currentUserRole={project.members?.find(
                (member) => member.userId === user?.id,
              )?.role}
              onOpen={(selected) => navigate(`/projects/${selected.id}/boards`)}
              onManageTeam={(selected) => navigate(`/projects/${selected.id}/members`)}
              onManage={openProjectMenu}
            />
          ))}
        </Box>
      )}
      <InfiniteScrollTrigger
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onLoadMore={() => void fetchNextPage()}
        label="Load more projects"
      />

      <ProjectActionsMenu
        anchorEl={menuAnchor}
        canManage={selectedRole === "OWNER" || selectedRole === "ADMIN"}
        canDelete={selectedRole === "OWNER"}
        canLeave={selectedRole === "ADMIN" || selectedRole === "MEMBER"}
        onClose={closeMenu}
        onEdit={editSelectedProject}
        onDelete={deleteSelectedProject}
        onManageTeam={manageSelectedTeam}
        onLeave={() => {
          setLeavingProject(selectedProject);
          closeMenu();
        }}
      />
      {isFormOpen && (
        <ProjectForm
          project={editingProject}
          onClose={() => setIsFormOpen(false)}
        />
      )}
      <ConfirmDialog open={Boolean(deletingProject)} title="Delete project" message={t("list.deleteConfirmation", { name: deletingProject?.name ?? "" })} confirmText="Delete project" cancelText="Cancel" confirmColor="error" loading={deleteProject.isPending} onClose={() => setDeletingProject(null)} onConfirm={() => deletingProject && deleteProject.mutate({ id: deletingProject.id, options: { onSuccess: () => setDeletingProject(null) } })} />
      <ConfirmDialog
        open={Boolean(leavingProject)}
        title="Leave project"
        message={`Leave "${leavingProject?.name ?? "this project"}"? Your open assignments will become unassigned and you will immediately lose access.`}
        confirmText="Leave project"
        cancelText="Cancel"
        confirmColor="error"
        loading={leaveProject.isPending}
        onClose={() => setLeavingProject(null)}
        onConfirm={() =>
          leavingProject &&
          leaveProject.mutate(leavingProject.id, {
            onSuccess: () => setLeavingProject(null),
          })
        }
      />
    </Box>
  );
}
