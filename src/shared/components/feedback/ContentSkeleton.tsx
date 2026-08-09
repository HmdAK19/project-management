import { Box, Skeleton, Stack } from "@mui/material";

type SkeletonCollectionProps = {
  count?: number;
  height?: number;
  kind?: "row" | "card";
};

const widths = [72, 58, 81, 65, 76, 61];

const SkeletonRow = ({ height, index }: { height: number; index: number }) => (
  <Stack
    direction="row"
    alignItems="center"
    spacing={{ xs: 1.25, sm: 1.75 }}
    sx={{
      minHeight: height,
      px: { xs: 1.25, sm: 1.75 },
      py: 1,
      border: 1,
      borderColor: "divider",
      borderRadius: 2.5,
      bgcolor: "background.paper",
    }}
  >
    <Skeleton variant="circular" width={30} height={30} />
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Skeleton height={17} width={`${widths[index % widths.length]}%`} />
      <Skeleton
        height={12}
        width={`${Math.max(34, widths[index % widths.length] - 22)}%`}
      />
    </Box>
    <Skeleton
      variant="rounded"
      width={64}
      height={24}
      sx={{ display: { xs: "none", sm: "block" } }}
    />
    <Skeleton variant="circular" width={28} height={28} />
  </Stack>
);

const SkeletonCard = ({ height, index }: { height: number; index: number }) => (
  <Stack
    justifyContent="space-between"
    sx={{
      height,
      p: { xs: 1.75, sm: 2 },
      border: 1,
      borderColor: "divider",
      borderRadius: 3,
      bgcolor: "background.paper",
    }}
  >
    <Stack direction="row" justifyContent="space-between" spacing={2}>
      <Box sx={{ flex: 1 }}>
        <Skeleton height={20} width={`${widths[index % widths.length]}%`} />
        <Skeleton height={13} width="42%" />
      </Box>
      <Skeleton variant="rounded" width={38} height={38} />
    </Stack>
    <Stack spacing={0.5}>
      <Skeleton height={13} width="100%" />
      <Skeleton height={13} width="78%" />
    </Stack>
    <Stack direction="row" alignItems="center" spacing={1}>
      <Skeleton variant="circular" width={28} height={28} />
      <Skeleton variant="rounded" width={72} height={24} />
      <Box sx={{ flex: 1 }} />
      <Skeleton variant="rounded" width={54} height={28} />
    </Stack>
  </Stack>
);

export const ContentSkeleton = ({
  count = 3,
  height = 58,
  kind = "row",
}: SkeletonCollectionProps) => (
  <Stack spacing={1} aria-hidden="true">
    {Array.from({ length: count }, (_, index) =>
      kind === "card" ? (
        <SkeletonCard key={index} height={height} index={index} />
      ) : (
        <SkeletonRow key={index} height={height} index={index} />
      ),
    )}
  </Stack>
);
