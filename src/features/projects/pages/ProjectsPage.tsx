import { Box, Grid, Typography, Skeleton, Button, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ProjectCard } from "@features/projects/components/ProjectCard";
import { useCreateProjectHandler, useProjects } from "@features/projects/hooks";
import { ProjectFormDialog } from "@features/projects/components/ProjectFormDialog";
import { useState } from "react";
import type { FormMode, ProjectFormValues } from "@features/projects/types";

const ProjectsPage = () => {
  const { data: projects, isLoading: isProjectsLoading, error } = useProjects();
  const [open, setOpen] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>("create");
  const { createProject, isLoading: isCreateLoading } =
    useCreateProjectHandler();

  const handleFormSubmit = async (data: ProjectFormValues) => {
    if (formMode == "create") {
      await createProject(data);
    } else {
      //
    }
  };

  const handleDelete = () => {};

  const openDialog = (mode: FormMode) => {
    setOpen(true);
    setFormMode(mode);
  };

  if (error) {
    return (
      <Stack>
        <Typography>خطایی در لود کردن لیست پروژه‌ها رخ داده است</Typography>
        <Typography>{error.message}</Typography>
      </Stack>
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
                  onEdit={() => openDialog("edit")}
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
        loading={isCreateLoading}
      />
    </Box>
  );
};

export default ProjectsPage;
