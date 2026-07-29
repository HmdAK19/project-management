import { Skeleton, Stack } from "@mui/material";

export const ProjectListSkeleton = () => (
  <Stack spacing={2}>
    {[1, 2, 3].map((id) => (
      <Skeleton key={id} variant="rounded" height={150} />
    ))}
  </Stack>
);
