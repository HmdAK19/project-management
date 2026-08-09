import { Box, Skeleton, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./BoardWorkspaceSkeleton.styles";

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
  <Box sx={componentStyles.skeletonCard}>
    <Skeleton
      height={18}
      width={`${index % 2 === 0 ? 76 : 62}%`}
      sx={skeletonSx}
    />
    <Skeleton height={13} width="92%" sx={skeletonSx} />
    <Stack direction="row" alignItems="center" sx={componentStyles.cardContent}>
      <Skeleton variant="rounded" width={58} height={22} sx={skeletonSx} />
      <Box sx={componentStyles.flexibleSkeleton} />
      <Skeleton variant="circular" width={26} height={26} sx={skeletonSx} />
    </Stack>
  </Box>
);

export const BoardWorkspaceSkeleton = () => {
  const { t } = useTranslation(NAMESPACES.board);

  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy="true"
      sx={componentStyles.root}
    >
      <Typography component="span" sx={componentStyles.srOnly}>
        {t("workspace.loading")}
      </Typography>

      <Box aria-hidden="true" sx={componentStyles.header}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Skeleton
            variant="rounded"
            height={40}
            sx={{ ...skeletonSx, width: { xs: "100%", sm: 240 } }}
          />
          <Box sx={componentStyles.headerActions}>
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

      <Box aria-hidden="true" sx={componentStyles.toolbar}>
        <Box sx={componentStyles.searchSkeleton}>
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

      <Box aria-hidden="true" sx={componentStyles.boardContent}>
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
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={componentStyles.sectionSpacing}
            >
              <Skeleton
                variant="rounded"
                width={8}
                height={24}
                sx={skeletonSx}
              />
              <Skeleton
                height={20}
                width={`${52 + columnIndex * 8}%`}
                sx={skeletonSx}
              />
              <Box sx={componentStyles.flexibleSkeleton} />
              <Skeleton
                variant="circular"
                width={28}
                height={28}
                sx={skeletonSx}
              />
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
};
