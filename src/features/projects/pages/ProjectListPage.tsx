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
} from "@features/projects/components";
import { useDeleteProject, useProjects } from "@features/projects/hooks";
import type { Project } from "@features/projects/types";
import { ConfirmDialog, ErrorView, LoadingTransition } from "@shared/components";

export default function ProjectListPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(NAMESPACES.project);
  const { data, isLoading, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useProjects();
  const deleteProject = useDeleteProject();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("updated");
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [editingProject, setEditingProject] = useState<Project>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const isRtl = i18n.language === "fa";
  const projects = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data],
  );
  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.toLowerCase();

    return projects.filter((project) =>
      `${project.name} ${project.key} ${project.category}`
        .toLowerCase()
        .includes(normalizedQuery),
    ).filter((project) => category === "all" || project.category === category).sort((left, right) => sort === "name" ? left.name.localeCompare(right.name) : sort === "workload" ? (right.stats?.openTasks ?? 0) - (left.stats?.openTasks ?? 0) : sort === "team" ? (right.members?.length ?? 0) - (left.members?.length ?? 0) : (right.updatedAt ?? "").localeCompare(left.updatedAt ?? ""));
  }, [projects, query, category, sort]);
  const categories = useMemo(() => Array.from(new Set(projects.map((project) => project.category).filter(Boolean))).sort(), [projects]);
  const portfolio = useMemo(() => ({ members: new Set(projects.flatMap((project) => project.members?.map((member) => member.userId) ?? [])).size, open: projects.reduce((sum, project) => sum + (project.stats?.openTasks ?? 0), 0), unassigned: projects.reduce((sum, project) => sum + (project.stats?.unassignedTasks ?? 0), 0) }), [projects]);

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

  return (
    <Box dir={isRtl ? "rtl" : "ltr"} sx={{ maxWidth: 1320, mx: "auto", py: { xs: 1, md: 2 } }}>
      <ProjectListHeader onCreate={openCreateForm} />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 1.5, mb: 2 }}>{[{ label: "Projects", value: projects.length, icon: <FolderKanban /> }, { label: "People", value: portfolio.members, icon: <Users /> }, { label: "Open work", value: portfolio.open, icon: <ListTodo /> }, { label: "Unassigned", value: portfolio.unassigned, icon: <CircleAlert />, warn: portfolio.unassigned > 0 }].map((metric) => <Card key={metric.label} variant="outlined" sx={{ p: 1.5, borderRadius: 2.5 }}><Stack direction="row" spacing={1.25} alignItems="center" color={metric.warn ? "warning.main" : "primary.main"}>{metric.icon}<Box><Typography variant="h6" lineHeight={1} fontWeight={850}>{metric.value}</Typography><Typography variant="caption" color="text.secondary">{metric.label}</Typography></Box></Stack></Card>)}</Box>
      <ProjectListToolbar projectCount={filteredProjects.length} query={query} onQueryChange={setQuery} category={category} categories={categories} sort={sort} onCategoryChange={setCategory} onSortChange={setSort} />

      {isError ? <ErrorView error={error} title="Could not load projects" action={<Button onClick={() => refetch()}>Try again</Button>} /> : (
        <LoadingTransition loading={isLoading} fallback={<ProjectListSkeleton />}>
          {filteredProjects.length === 0 ? (
            <ProjectListEmptyState hasQuery={Boolean(query)} onCreate={openCreateForm} />
          ) : (
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))", xl: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  isRtl={isRtl}
                  project={project}
                  onOpen={(selected) => navigate(`/projects/${selected.id}/boards`)}
                  onManageTeam={(selected) => navigate(`/projects/${selected.id}/members`)}
                  onManage={openProjectMenu}
                />
              ))}
            </Box>
          )}
        </LoadingTransition>
      )}
      {hasNextPage && <Box sx={{ textAlign: "center", mt: 2 }}><Button variant="outlined" loading={isFetchingNextPage} onClick={() => fetchNextPage()}>Load more projects</Button></Box>}

      <ProjectActionsMenu
        anchorEl={menuAnchor}
        onClose={closeMenu}
        onEdit={editSelectedProject}
        onDelete={deleteSelectedProject}
        onManageTeam={manageSelectedTeam}
      />
      {isFormOpen && (
        <ProjectForm
          project={editingProject}
          onClose={() => setIsFormOpen(false)}
        />
      )}
      <ConfirmDialog open={Boolean(deletingProject)} title="Delete project" message={t("list.deleteConfirmation", { name: deletingProject?.name ?? "" })} confirmText="Delete project" cancelText="Cancel" confirmColor="error" loading={deleteProject.isPending} onClose={() => setDeletingProject(null)} onConfirm={() => deletingProject && deleteProject.mutate({ id: deletingProject.id, options: { onSuccess: () => setDeletingProject(null) } })} />
    </Box>
  );
}
