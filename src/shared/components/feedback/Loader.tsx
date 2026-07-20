import { Box, Skeleton, Stack, Typography } from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";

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
  <Box
    component="aside"
    aria-hidden="true"
    sx={{
      width: { xs: 0, md: 248 },
      overflow: "hidden",
      flexShrink: 0,
      borderInlineEnd: { md: 1 },
      borderColor: "divider",
      bgcolor: "background.paper",
      display: { xs: "none", md: "block" },
    }}
  >
    <Stack sx={{ height: "100%", p: 2.5 }} spacing={3}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Skeleton variant="rounded" width={38} height={38} sx={skeletonSx} />
        <Box sx={{ flex: 1 }}>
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
            <Skeleton variant="circular" width={22} height={22} sx={skeletonSx} />
            <Skeleton width={`${width}%`} height={16} sx={skeletonSx} />
          </Stack>
        ))}
      </Stack>

      <Box sx={{ flex: 1 }} />
      <Skeleton variant="rounded" height={58} sx={skeletonSx} />
    </Stack>
  </Box>
);

export const Loader = () => (
  <Box
    role="status"
    aria-live="polite"
    aria-busy="true"
    sx={{
      position: "relative",
      display: "flex",
      width: "100%",
      minHeight: "100dvh",
      overflow: "hidden",
      bgcolor: "background.default",
      "@media (prefers-reduced-motion: reduce)": {
        "& .MuiSkeleton-root::after": { animation: "none" },
        "& .loader-mark": { animation: "none" },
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
      Loading workspace
    </Typography>

    <NavigationSkeleton />

    <Box sx={{ minWidth: 0, flex: 1 }}>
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
          <Skeleton variant="circular" width={36} height={36} sx={skeletonSx} />
          <Skeleton variant="circular" width={36} height={36} sx={skeletonSx} />
          <Skeleton variant="circular" width={36} height={36} sx={skeletonSx} />
        </Stack>
      </Box>

      <Box
        component="main"
        aria-hidden="true"
        sx={{
          position: "relative",
          maxWidth: 1440,
          mx: "auto",
          p: { xs: 2, sm: 3, lg: 4 },
        }}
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
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box sx={{ width: { xs: "58%", sm: 280 } }}>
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

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(4, minmax(0, 1fr))",
              },
              gap: { xs: 1.5, sm: 2 },
            }}
          >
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
                  boxShadow: (theme) => `0 8px 30px ${alpha(theme.palette.common.black, 0.035)}`,
                }}
              >
                <Stack direction="row" justifyContent="space-between">
                  <Box sx={{ width: "60%" }}>
                    <Skeleton height={14} width="78%" sx={skeletonSx} />
                    <Skeleton height={34} width="55%" sx={skeletonSx} />
                  </Box>
                  <Skeleton variant="rounded" width={38} height={38} sx={skeletonSx} />
                </Stack>
                <Skeleton height={12} width="48%" sx={{ ...skeletonSx, mt: 1.5 }} />
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.65fr) minmax(280px, .75fr)" },
              gap: 2,
            }}
          >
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
                  boxShadow: (theme) => `0 10px 36px ${alpha(theme.palette.common.black, 0.04)}`,
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box sx={{ width: 150 }}>
                    <Skeleton height={20} width="80%" sx={skeletonSx} />
                    <Skeleton height={12} width="55%" sx={skeletonSx} />
                  </Box>
                  <Skeleton variant="rounded" width={72} height={30} sx={skeletonSx} />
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
