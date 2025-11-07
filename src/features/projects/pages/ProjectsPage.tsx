import { Box, Grid, Typography, Skeleton, Button, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ProjectCard } from "@features/projects/components/ProjectCard";
import { useProjects } from "@features/projects/hooks";

const ProjectsPage = () => {
  const { data: projects, isLoading, error } = useProjects();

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
        >
          Create
        </Button>
      </Stack>

      <Grid container spacing={2}>
        {isLoading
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
                <ProjectCard project={project} />
              </Grid>
            ))}
      </Grid>
    </Box>
  );
};

export default ProjectsPage;
