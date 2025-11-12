import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Skeleton,
  Button,
  Stack,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import { ProjectCard } from "@features/projects/components/ProjectCard";
import { ProjectFormDialog } from "@features/projects/components/ProjectFormDialog";
import { DeleteProjectDialog } from "@features/projects/components/DeleteProjectDialog";
import {
  useCreateProjectHandler,
  useDeleteProjectHandler,
  useProjects,
  useUpdateProjectHandler,
} from "@features/projects/hooks";
import type {
  FormMode,
  Project,
  ProjectFormValues,
} from "@features/projects/types";

const ProjectsPage = () => {
  const [openFormDialog, setOpenFormDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>("create");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && fetchNextPage(),
      { threshold: 1.0 }
    );

    const el = loadMoreRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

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

  const getInitialFormData = useCallback((): ProjectFormValues => {
    return selectedProject && formMode === "edit"
      ? { ...selectedProject }
      : { name: "", description: "", status: "ACTIVE" };
  }, [selectedProject, formMode]);

  const renderSkeletons = (count: number) =>
    Array.from({ length: count }).map((_, i) => (
      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={`skeleton-${i}`}>
        <Skeleton variant="rounded" height={160} sx={{ borderRadius: 2 }} />
      </Grid>
    ));

  if (error) {
    return (
      <Alert severity="error">
        <Stack spacing={1}>
          <Typography>خطایی در لود کردن لیست پروژه‌ها رخ داده است</Typography>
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
          Projects
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ alignSelf: { xs: "stretch", sm: "flex-end" } }}
          onClick={() => openProjectForm("create")}
        >
          Create
        </Button>
      </Stack>

      <Grid container spacing={2}>
        {isProjectsLoading && renderSkeletons(3)}
        {!isProjectsLoading &&
          projects?.map((project) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project?.id}>
              <ProjectCard
                onEdit={handleEdit}
                onDelete={handleDelete}
                project={project}
              />
            </Grid>
          ))}
        {isFetchingNextPage && renderSkeletons(3)}
      </Grid>

      <Stack
        alignItems="center"
        justifyContent="center"
        mt={3}
        ref={loadMoreRef}
      >
        {!isFetchingNextPage && hasNextPage && (
          <Button onClick={() => fetchNextPage()} sx={{ mt: 1 }}>
            Load more
          </Button>
        )}
        {!hasNextPage && projects.length > 0 && (
          <Typography color="text.secondary" variant="body2" mt={2}>
            همه پروژه‌ها بارگذاری شدند
          </Typography>
        )}
      </Stack>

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
