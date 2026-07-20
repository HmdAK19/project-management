import { Box, Skeleton, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

const taskRows = [3, 2, 4];

const skeletonSx = {
  bgcolor: (theme: { palette: { primary: { main: string } } }) =>
    alpha(theme.palette.primary.main, 0.09),
  "&::after": {
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,.38), transparent)",
  },
};

const TaskSkeleton = ({ index }: { index: number }) => (
  <Box
    sx={{
      p: 1.5,
      border: 1,
      borderColor: "divider",
      borderRadius: 2.5,
      bgcolor: "background.paper",
    }}
  >
    <Skeleton
      height={18}
      width={`${index % 2 === 0 ? 76 : 62}%`}
      sx={skeletonSx}
    />
    <Skeleton height={13} width="92%" sx={skeletonSx} />
    <Stack direction="row" alignItems="center" sx={{ mt: 1.5 }}>
      <Skeleton variant="rounded" width={58} height={22} sx={skeletonSx} />
      <Box sx={{ flex: 1 }} />
      <Skeleton variant="circular" width={26} height={26} sx={skeletonSx} />
    </Stack>
  </Box>
);

export const BoardWorkspaceSkeleton = () => (
  <Box
    role="status"
    aria-live="polite"
    aria-busy="true"
    sx={{
      height: "100%",
      flex: 1,
      minHeight: 0,
      display: "flex",
      flexDirection: "column",
      bgcolor: "background.default",
      overflow: "hidden",
      "@media (prefers-reduced-motion: reduce)": {
        "& .MuiSkeleton-root::after": { animation: "none" },
      },
    }}
  >
    <Typography
      component="span"
      sx={{
        position: "absolute",
        width: 1,
        height: 1,
        p: 0,
        m: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        border: 0,
      }}
    >
      Loading board
    </Typography>

    <Box
      aria-hidden="true"
      sx={{
        px: { xs: 1.25, sm: 2, md: 3 },
        py: 1.5,
        display: "flex",
        alignItems: { xs: "stretch", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        gap: 1.5,
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Skeleton
          variant="rounded"
          height={40}
          sx={{ ...skeletonSx, width: { xs: "100%", sm: 240 } }}
        />
        <Box sx={{ width: 180, display: { xs: "none", md: "block" } }}>
          <Skeleton height={13} width="48%" sx={skeletonSx} />
          <Skeleton height={17} width="100%" sx={skeletonSx} />
        </Box>
      </Stack>
      <Stack direction="row" spacing={1} justifyContent="flex-end">
        <Skeleton variant="rounded" width={104} height={40} sx={skeletonSx} />
        <Skeleton variant="circular" width={40} height={40} sx={skeletonSx} />
        <Skeleton variant="circular" width={40} height={40} sx={skeletonSx} />
      </Stack>
    </Box>

    <Box
      aria-hidden="true"
      sx={{
        px: { xs: 2, md: 3 },
        py: 1.25,
        display: "flex",
        alignItems: { xs: "stretch", sm: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.25,
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Box sx={{ width: { xs: "72%", sm: 280 } }}>
        <Skeleton height={17} width="38%" sx={skeletonSx} />
        <Skeleton height={13} width="100%" sx={skeletonSx} />
      </Box>
      <Stack direction="row" spacing={1}>
        <Skeleton
          variant="rounded"
          height={40}
          sx={{ ...skeletonSx, width: { xs: "100%", sm: 210 } }}
        />
        <Skeleton variant="rounded" width={72} height={28} sx={skeletonSx} />
      </Stack>
    </Box>

    <Box
      aria-hidden="true"
      sx={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        gap: { xs: 1.25, sm: 2 },
        overflow: "hidden",
        p: { xs: 1, sm: 2 },
      }}
    >
      {taskRows.map((taskCount, columnIndex) => (
        <Box
          key={taskCount}
          sx={{
            minWidth: { xs: "calc(100vw - 48px)", sm: 320 },
            width: { xs: "calc(100vw - 48px)", sm: 320 },
            p: 1.5,
            borderRadius: 3,
            bgcolor: (theme) => alpha(theme.palette.background.paper, 0.72),
            border: 1,
            borderColor: "divider",
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
            <Skeleton variant="rounded" width={8} height={24} sx={skeletonSx} />
            <Skeleton height={20} width={`${52 + columnIndex * 8}%`} sx={skeletonSx} />
            <Box sx={{ flex: 1 }} />
            <Skeleton variant="circular" width={28} height={28} sx={skeletonSx} />
          </Stack>
          <Stack spacing={1.25}>
            {Array.from({ length: taskCount }, (_, taskIndex) => (
              <TaskSkeleton key={taskIndex} index={taskIndex + columnIndex} />
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  </Box>
);
