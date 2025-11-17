import { Card, CardContent, Skeleton } from "@mui/material";

type Props = {
  count: number;
};

export const ProjectListSkeleton = ({ count }: Props) => {
  return Array.from({ length: count }).map((_, index) => (
    <Card sx={{ borderRadius: 3 }} key={`skeleton-${index}`}>
      <CardContent>
        <Skeleton variant="text" width="80%" height={28} />
        <Skeleton variant="text" width="60%" height={20} />
        <Skeleton
          variant="rounded"
          width={80}
          height={24}
          sx={{ borderRadius: 1, my: 1 }}
        />
        <Skeleton variant="circular" width={40} height={40} />
      </CardContent>
    </Card>
  ));
};
