import { Card, CardContent, Skeleton } from "@mui/material";

type Props = {
  count: number;
};

export const BoardListSkeleton = ({ count }: Props) => {
  return Array.from({ length: count }).map((_, index) => (
    <Card sx={{ borderRadius: 3 }} key={`skeleton-${index}`}>
      <CardContent>
        <Skeleton variant="text" width="80%" height={28} />
        <Skeleton variant="circular" width={40} height={40} />
      </CardContent>
    </Card>
  ));
};
