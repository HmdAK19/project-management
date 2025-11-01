import { Grid, Card, CardContent, Skeleton } from "@mui/material";

export const ProjectListSkeleton = () => {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: 6 }).map((_, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Skeleton variant="text" width="80%" height={28} />
              <Skeleton variant="text" width="60%" height={20} />
              <Skeleton
                variant="rectangular"
                width={80}
                height={24}
                sx={{ borderRadius: 1, my: 1 }}
              />
              <Skeleton variant="circular" width={40} height={40} />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
