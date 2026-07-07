import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Box, Typography, Button, Stack, Alert } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import {
  ProjectCard,
  ProjectFormDialog,
  DeleteProjectDialog,
  ProjectListSkeleton,
} from "@features/projects/components";
import {
  useCreateProjectHandler,
  useDeleteProjectHandler,
  useProjects,
  useUpdateProjectHandler,
} from "@features/projects/hooks";
import type {
  Project,
  ProjectFormValues,
} from "@features/projects/types";
import { VirtualGrid } from "@/shared/components";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import type { FormMode } from "@/shared/types";
import { NAMESPACES } from "@app/i18n";

const ProjectsPage = () => {
  const { t } = useTranslation(NAMESPACES.project);
  const navigate = useNavigate();
  const [openFormDialog, setOpenFormDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>("create");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isProjectsLoading,
    error,
  } = useProjects();
  const { createProject, isLoading: isCreateLoading } =
    useCreateProjectHandler();
  const { updateProject, isLoading: isUpdateLoading } =
    useUpdateProjectHandler();
  const { deleteProject, isLoading: isDeleteLoading } =
    useDeleteProjectHandler();

  const projects = useMemo(
    () => data?.pages.flatMap((p) => p.data) ?? [],
    [data]
  );

  const openProjectForm = useCallback((mode: FormMode, project?: Project) => {
    setFormMode(mode);
    setSelectedProject(project ?? null);
    setOpenFormDialog(true);
  }, []);

  const handleFormSubmit = useCallback(
    async (formData: ProjectFormValues) => {
      if (formMode === "create") {
        await createProject(formData);
      } else if (selectedProject) {
        await updateProject(selectedProject, formData);
      }
      setOpenFormDialog(false);
    },
    [formMode, createProject, updateProject, selectedProject]
  );

  const handleDeleteConfirm = useCallback(async () => {
    if (selectedProject) {
      await deleteProject(selectedProject);
      setOpenDeleteDialog(false);
    }
  }, [deleteProject, selectedProject]);

  const handleEdit = useCallback(
    (project: Project) => openProjectForm("edit", project),
    [openProjectForm]
  );

  const handleDelete = useCallback((project: Project) => {
    setSelectedProject(project);
    setOpenDeleteDialog(true);
  }, []);

  const handleDetail = useCallback(
    (project: Project) => {
      navigate(ROUTES.PROJECT_DETAIL(project.id));
    },
    [navigate]
  );

  const getInitialFormData = useCallback((): ProjectFormValues => {
    return selectedProject && formMode === "edit"
      ? { ...selectedProject }
      : { name: "", description: "", status: "ACTIVE" };
  }, [selectedProject, formMode]);

  if (error) {
    return (
      <Alert severity="error">
        <Stack spacing={1}>
          <Typography>{t("page.loadError")}</Typography>
          <Typography>{error.message}</Typography>
        </Stack>
      </Alert>
    );
  }

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        spacing={2}
        mb={3}
      >
        <Typography variant="h5" fontWeight={600}>
          {t("page.title")}
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ alignSelf: { xs: "stretch", sm: "flex-end" } }}
          onClick={() => openProjectForm("create")}
        >
          {t("page.createButton")}
        </Button>
      </Stack>
      <VirtualGrid<Project>
        data={projects}
        renderItem={(project) => (
          <ProjectCard
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDetail={handleDetail}
            project={project}
            height={200}
          />
        )}
        loadMore={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isLoading={isProjectsLoading}
        columns={{ xs: 1, sm: 2, md: 3, lg: 4, xl: 6 }}
        overscan={400}
        skeletons={ProjectListSkeleton}
      />

      <ProjectFormDialog
        open={openFormDialog}
        onClose={() => setOpenFormDialog(false)}
        onSubmit={handleFormSubmit}
        mode={formMode}
        loading={formMode === "create" ? isCreateLoading : isUpdateLoading}
        initialData={getInitialFormData()}
      />
      <DeleteProjectDialog
        projectName={selectedProject?.name}
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        loading={isDeleteLoading}
      />
    </Box>
  );
};

export default ProjectsPage;
