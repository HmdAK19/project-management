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
import {
  useCreateProjectHandler,
  useDeleteProjectHandler,
  useProjects,
  useUpdateProjectHandler,
} from "@features/projects/hooks";
import { ProjectFormDialog } from "@features/projects/components/ProjectFormDialog";
import { useState } from "react";
import type {
  FormMode,
  Project,
  ProjectFormValues,
} from "@features/projects/types";
import { DeleteProjectDialog } from "@features/projects/components/DeleteProjectDialog";

const ProjectsPage = () => {
  const { data: projects, isLoading: isProjectsLoading, error } = useProjects();
  const [open, setOpen] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>("create");
  const [selectedProject, setSelectedProject] = useState<Project>();
  const { createProject, isLoading: isCreateLoading } =
    useCreateProjectHandler();
  const { updateProject, isLoading: isUpdateLoading } =
    useUpdateProjectHandler();
  const { deleteProject, isLoading: isDeleteLoading } =
    useDeleteProjectHandler();

  const handleDeleteConfirm = async () => {
    await deleteProject(selectedProject);
  };

  const handleFormSubmit = async (data: ProjectFormValues) => {
    if (formMode == "create") {
      await createProject(data);
    } else {
      await updateProject(selectedProject, data);
    }
  };

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    openDialog("edit");
  };

  const openDialog = (mode: FormMode) => {
    setOpen(true);
    setFormMode(mode);
  };

  const handleDelete = (project: Project) => {
    setSelectedProject(project);
    setOpenDeleteDialog(true);
  };

  const getInitialData = (): ProjectFormValues => {
    const base: ProjectFormValues = {
      name: "",
      description: "",
      status: "ACTIVE",
    };

    if (formMode === "edit" && selectedProject) {
      return {
        ...base,
        ...selectedProject,
      };
    }

    return base;
  };

  if (error) {
    return (
      <Alert severity="error">
        <Stack>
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
          onClick={() => openDialog("create")}
        >
          Create
        </Button>
      </Stack>

      <Grid container spacing={2}>
        {isProjectsLoading
          ? Array.from(new Array(3)).map((_, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={`skeleton-${index}`}>
                <Skeleton
                  variant="rectangular"
                  height={160}
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
            ))
          : projects?.map((project) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
                <ProjectCard
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  project={project}
                />
              </Grid>
            ))}
      </Grid>

      <ProjectFormDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleFormSubmit}
        mode={formMode}
        loading={formMode === "create" ? isCreateLoading : isUpdateLoading}
        initialData={getInitialData()}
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
