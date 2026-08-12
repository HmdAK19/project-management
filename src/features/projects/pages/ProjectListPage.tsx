import { useMemo, useState } from "react";

import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { CircleAlert, FolderKanban, ListTodo, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import type { AppDispatch } from "@app/store";
import { useAuth } from "@features/auth";
import { useLeaveProject } from "@features/members";
import {
  ConfirmDialog,
  ErrorView,
  InfiniteScrollTrigger,
  VirtualGrid,
} from "@shared/components";
import { ROUTES } from "@shared/constants";

import {
  ProjectActionsMenu,
  ProjectCard,
  ProjectForm,
  ProjectListEmptyState,
  ProjectListHeader,
  ProjectListSkeleton,
  ProjectListToolbar,
  WorkspaceOnboardingEmptyState,
} from "../components";
import {
  filterAndSortProjects,
  getProjectCategories,
  getProjectPortfolioMetrics,
} from "../domain";
import { useDeleteProject, useProjects } from "../hooks";
import { setActiveProjectId } from "../store";
import type { Project, ProjectSort } from "../types";
import { componentStyles } from "./ProjectListPage.styles";

export const ProjectListPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();
  const { t, i18n } = useTranslation(NAMESPACES.project);
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useProjects();
  const deleteProject = useDeleteProject();
  const leaveProject = useLeaveProject();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<ProjectSort>("updated");
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [leavingProject, setLeavingProject] = useState<Project | null>(null);
  const [editingProject, setEditingProject] = useState<Project>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [menuAnchorPosition, setMenuAnchorPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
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
    setMenuAnchorPosition(null);
    setSelectedProject(null);
  };
  const openCreateForm = () => {
    setEditingProject(undefined);
    setIsFormOpen(true);
  };
  const openCreatedProject = (project: Project) => {
    dispatch(setActiveProjectId(project.id));
    navigate(ROUTES.PROJECT_DASHBOARD(project.id), { replace: true });
  };
  const openProjectMenu = (
    event: React.MouseEvent<HTMLElement>,
    project: Project,
  ) => {
    event.stopPropagation();
    const anchorRect = event.currentTarget.getBoundingClientRect();
    setMenuAnchorPosition({
      top: anchorRect.bottom + 4,
      left: anchorRect.right,
    });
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
  const manageSelectedTeam = () => {
    if (selectedProject) navigate(`/projects/${selectedProject.id}/members`);
    closeMenu();
  };

  if (isError) {
    return (
      <Box sx={componentStyles.root}>
        <ErrorView
          error={error}
          title={t("list.loadError")}
          action={<Button onClick={() => refetch()}>{t("list.retry")}</Button>}
        />
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box sx={componentStyles.retryContainer}>
        <ProjectListSkeleton />
      </Box>
    );
  }

  if (!projects.length) {
    return (
      <Box
        dir={isRtl ? "rtl" : "ltr"}
        sx={componentStyles.responsiveContentWidth}
      >
        <WorkspaceOnboardingEmptyState
          userName={user?.name}
          onCreate={openCreateForm}
        />
        {isFormOpen && (
          <ProjectForm
            onClose={() => setIsFormOpen(false)}
            onCreated={openCreatedProject}
          />
        )}
      </Box>
    );
  }

  return (
    <Box dir={isRtl ? "rtl" : "ltr"} sx={componentStyles.retryContainer}>
      <ProjectListHeader onCreate={openCreateForm} />
      <Box sx={componentStyles.responsiveDataGrid}>
        {[
          { key: "projects", value: projects.length, icon: <FolderKanban /> },
          { key: "people", value: portfolio.members, icon: <Users /> },
          { key: "open", value: portfolio.open, icon: <ListTodo /> },
          {
            key: "unassigned",
            value: portfolio.unassigned,
            icon: <CircleAlert />,
            warn: portfolio.unassigned > 0,
          },
        ].map((metric) => (
          <Card
            key={metric.key}
            variant="outlined"
            sx={componentStyles.keyPanel}
          >
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              color={metric.warn ? "warning.main" : "primary.main"}
            >
              {metric.icon}
              <Box>
                <Typography variant="h6" lineHeight={1} fontWeight={850}>
                  {metric.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {t(`list.metrics.${metric.key}`)}
                </Typography>
              </Box>
            </Stack>
          </Card>
        ))}
      </Box>
      <ProjectListToolbar
        projectCount={filteredProjects.length}
        query={query}
        onQueryChange={setQuery}
        category={category}
        categories={categories}
        sort={sort}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />

      {filteredProjects.length === 0 ? (
        <>
          <ProjectListEmptyState
            hasQuery={Boolean(query)}
            onCreate={openCreateForm}
          />
          <InfiniteScrollTrigger
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={() => void fetchNextPage()}
            label={t("list.loadMore")}
          />
        </>
      ) : (
        <VirtualGrid
          data={filteredProjects}
          columns={{ xs: 1, sm: 2, md: 2, lg: 3, xl: 4 }}
          skeletons={ProjectListSkeleton}
          getItemKey={(project) => project.id}
          ariaLabel={t("list.title")}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          loadMore={() => void fetchNextPage()}
          renderItem={(project) => (
            <ProjectCard
              isRtl={isRtl}
              project={project}
              hasActions={
                project.members?.some(
                  (member) =>
                    member.userId === user?.id && member.role !== "VIEWER",
                ) ?? false
              }
              canManageTeam={
                project.members?.some(
                  (member) =>
                    member.userId === user?.id &&
                    (member.role === "OWNER" || member.role === "ADMIN"),
                ) ?? false
              }
              currentUserRole={
                project.members?.find((member) => member.userId === user?.id)
                  ?.role
              }
              onOpen={(selected) => navigate(`/projects/${selected.id}/boards`)}
              onManageTeam={(selected) =>
                navigate(`/projects/${selected.id}/members`)
              }
              onManage={openProjectMenu}
            />
          )}
        />
      )}

      <ProjectActionsMenu
        anchorPosition={menuAnchorPosition}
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
      <ConfirmDialog
        open={Boolean(deletingProject)}
        title={t("list.deleteTitle")}
        message={t("list.deleteConfirmation", {
          name: deletingProject?.name ?? "",
        })}
        confirmText={t("list.deleteConfirm")}
        cancelText={t("list.cancel")}
        confirmColor="error"
        loading={deleteProject.isPending}
        onClose={() => setDeletingProject(null)}
        onConfirm={() =>
          deletingProject &&
          deleteProject.mutate({
            id: deletingProject.id,
            options: { onSuccess: () => setDeletingProject(null) },
          })
        }
      />
      <ConfirmDialog
        open={Boolean(leavingProject)}
        title={t("list.leaveTitle")}
        message={t("list.leaveMessage", {
          name: leavingProject?.name ?? t("list.thisProject"),
        })}
        confirmText={t("list.leaveConfirm")}
        cancelText={t("list.cancel")}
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
};
