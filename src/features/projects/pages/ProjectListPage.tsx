import { useMemo, useState } from "react";
import { Box, Stack } from "@mui/material";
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

export default function ProjectListPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(NAMESPACES.project);
  const { data, isLoading } = useProjects();
  const deleteProject = useDeleteProject();
  const [query, setQuery] = useState("");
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
    );
  }, [projects, query]);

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
    if (
      selectedProject &&
      window.confirm(
        t("list.deleteConfirmation", { name: selectedProject.name }),
      )
    ) {
      deleteProject.mutate({ id: selectedProject.id });
    }
    closeMenu();
  };

  return (
    <Box dir={isRtl ? "rtl" : "ltr"} sx={{ maxWidth: 1320, mx: "auto", py: { xs: 1, md: 2 } }}>
      <ProjectListHeader onCreate={openCreateForm} />
      <ProjectListToolbar projectCount={projects.length} query={query} onQueryChange={setQuery} />

      {isLoading ? (
        <ProjectListSkeleton />
      ) : filteredProjects.length === 0 ? (
        <ProjectListEmptyState hasQuery={Boolean(query)} onCreate={openCreateForm} />
      ) : (
        <Stack spacing={1.75}>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              isRtl={isRtl}
              project={project}
              onOpen={(selected) => navigate(`/projects/${selected.id}/boards`)}
              onManage={openProjectMenu}
            />
          ))}
        </Stack>
      )}

      <ProjectActionsMenu
        anchorEl={menuAnchor}
        onClose={closeMenu}
        onEdit={editSelectedProject}
        onDelete={deleteSelectedProject}
      />
      {isFormOpen && (
        <ProjectForm
          project={editingProject}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </Box>
  );
}
