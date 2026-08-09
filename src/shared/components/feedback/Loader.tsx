import { Box, Skeleton, Stack, Typography } from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import { componentStyles } from "./Loader.styles";

const breathe = keyframes`
  0%, 100% { transform: scale(.94); opacity: .65; }
  50% { transform: scale(1); opacity: 1; }
`;

const skeletonSx = {
  bgcolor: (theme: { palette: { primary: { main: string } } }) =>
    alpha(theme.palette.primary.main, 0.09),
  "&::after": {
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,.42), transparent)",
  },
};

const NavigationSkeleton = () => (
  <Box component="aside" aria-hidden="true" sx={componentStyles.root}>
    <Stack sx={componentStyles.loaderSection} spacing={3}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Skeleton variant="rounded" width={38} height={38} sx={skeletonSx} />
        <Box sx={componentStyles.primaryLoaderSection}>
          <Skeleton width="70%" height={18} sx={skeletonSx} />
          <Skeleton width="42%" height={12} sx={skeletonSx} />
        </Box>
      </Stack>

      <Skeleton variant="rounded" height={48} sx={skeletonSx} />

      <Stack spacing={1.2}>
        {[76, 58, 68, 52, 63, 55].map((width, index) => (
          <Stack
            key={width}
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{
              px: 1.25,
              py: 0.9,
              borderRadius: 2,
              bgcolor:
                index === 0
                  ? (theme) => alpha(theme.palette.primary.main, 0.07)
                  : "transparent",
            }}
          >
            <Skeleton
              variant="circular"
              width={22}
              height={22}
              sx={skeletonSx}
            />
            <Skeleton width={`${width}%`} height={16} sx={skeletonSx} />
          </Stack>
        ))}
      </Stack>

      <Box sx={componentStyles.primaryLoaderSection} />
      <Skeleton variant="rounded" height={58} sx={skeletonSx} />
    </Stack>
  </Box>
);

export const Loader = () => {
  const { t } = useTranslation();

  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy="true"
      sx={componentStyles.responsiveContentWidth}
    >
      <Typography component="span" sx={componentStyles.descriptionText}>
        {t("loading.workspace")}
      </Typography>

      <NavigationSkeleton />

      <Box sx={componentStyles.flexibleContent}>
        <Box
          component="header"
          aria-hidden="true"
          sx={{
            height: 72,
            px: { xs: 2, sm: 3 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: (theme) => alpha(theme.palette.background.paper, 0.82),
            backdropFilter: "blur(14px)",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Skeleton
              variant="rounded"
              width={38}
              height={38}
              sx={{ ...skeletonSx, display: { md: "none" } }}
            />
            <Box>
              <Skeleton width={130} height={18} sx={skeletonSx} />
              <Skeleton width={82} height={12} sx={skeletonSx} />
            </Box>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Skeleton
              variant="circular"
              width={36}
              height={36}
              sx={skeletonSx}
            />
            <Skeleton
              variant="circular"
              width={36}
              height={36}
              sx={skeletonSx}
            />
            <Skeleton
              variant="circular"
              width={36}
              height={36}
              sx={skeletonSx}
            />
          </Stack>
        </Box>

        <Box
          component="main"
          aria-hidden="true"
          sx={componentStyles.mainContainer}
        >
          <Box
            sx={{
              position: "absolute",
              insetInlineEnd: "8%",
              top: "7%",
              width: 280,
              height: 280,
              borderRadius: "50%",
              background: (theme) =>
                `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.12)}, transparent 68%)`,
              pointerEvents: "none",
            }}
          />

          <Stack spacing={3}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box sx={componentStyles.primaryResponsiveContentWidth}>
                <Skeleton height={32} width="74%" sx={skeletonSx} />
                <Skeleton height={16} width="100%" sx={skeletonSx} />
              </Box>
              <Box
                className="loader-mark"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  display: "grid",
                  placeItems: "center",
                  color: "primary.contrastText",
                  fontWeight: 900,
                  fontSize: 18,
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.primary.main} 55%, ${theme.palette.secondary.main})`,
                  boxShadow: (theme) =>
                    `0 14px 32px ${alpha(theme.palette.primary.main, 0.28)}`,
                  animation: `${breathe} 1.8s ease-in-out infinite`,
                }}
              >
                J
              </Box>
            </Stack>

            <Box sx={componentStyles.responsiveDataGrid}>
              {[0, 1, 2, 3].map((item) => (
                <Box
                  key={item}
                  sx={{
                    p: { xs: 1.75, sm: 2.25 },
                    minHeight: 124,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 3,
                    bgcolor: "background.paper",
                    boxShadow: (theme) =>
                      `0 8px 30px ${alpha(theme.palette.common.black, 0.035)}`,
                  }}
                >
                  <Stack direction="row" justifyContent="space-between">
                    <Box sx={componentStyles.secondaryResponsiveContentWidth}>
                      <Skeleton height={14} width="78%" sx={skeletonSx} />
                      <Skeleton height={34} width="55%" sx={skeletonSx} />
                    </Box>
                    <Skeleton
                      variant="rounded"
                      width={38}
                      height={38}
                      sx={skeletonSx}
                    />
                  </Stack>
                  <Skeleton
                    height={12}
                    width="48%"
                    sx={{ ...skeletonSx, mt: 1.5 }}
                  />
                </Box>
              ))}
            </Box>

            <Box sx={componentStyles.compactContentContainer}>
              {["main", "side"].map((section) => (
                <Box
                  key={section}
                  sx={{
                    p: { xs: 2, sm: 2.5 },
                    height: { xs: section === "main" ? 270 : 190, sm: 320 },
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 3,
                    bgcolor: "background.paper",
                    boxShadow: (theme) =>
                      `0 10px 36px ${alpha(theme.palette.common.black, 0.04)}`,
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box sx={componentStyles.expandedContentContainer}>
                      <Skeleton height={20} width="80%" sx={skeletonSx} />
                      <Skeleton height={12} width="55%" sx={skeletonSx} />
                    </Box>
                    <Skeleton
                      variant="rounded"
                      width={72}
                      height={30}
                      sx={skeletonSx}
                    />
                  </Stack>
                  <Box
                    sx={{
                      mt: 3,
                      height: "calc(100% - 62px)",
                      borderRadius: 2,
                      background: (theme) =>
                        `repeating-linear-gradient(to bottom, transparent 0, transparent 47px, ${alpha(theme.palette.divider, 0.65)} 48px)`,
                      display: "flex",
                      alignItems: "flex-end",
                      gap: 1.25,
                      px: 1,
                    }}
                  >
                    {[38, 62, 45, 78, 58, 88, 68].map((height) => (
                      <Skeleton
                        key={height}
                        variant="rounded"
                        width="100%"
                        height={`${height}%`}
                        sx={skeletonSx}
                      />
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};
