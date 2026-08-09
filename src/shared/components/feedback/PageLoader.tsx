import { Box, Skeleton, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import { componentStyles } from "./PageLoader.styles";

const placeholderSx = {
  bgcolor: (theme: { palette: { primary: { main: string } } }) =>
    alpha(theme.palette.primary.main, 0.08),
  "&::after": {
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,.38), transparent)",
  },
};

export const PageLoader = () => {
  const { t } = useTranslation();

  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy="true"
      sx={componentStyles.root}
    >
      <Typography component="span" sx={componentStyles.descriptionText}>
        {t("loading.page")}
      </Typography>

      <Stack spacing={{ xs: 2, md: 2.5 }} aria-hidden="true">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          gap={2}
        >
          <Box sx={componentStyles.secondaryResponsiveContentWidth}>
            <Skeleton height={34} width="68%" sx={placeholderSx} />
            <Skeleton height={16} width="100%" sx={placeholderSx} />
          </Box>
          <Stack direction="row" spacing={1}>
            <Skeleton
              variant="rounded"
              width={92}
              height={38}
              sx={placeholderSx}
            />
            <Skeleton
              variant="rounded"
              width={118}
              height={38}
              sx={placeholderSx}
            />
          </Stack>
        </Stack>

        <Box sx={componentStyles.responsiveDataGrid}>
          {[0, 1, 2, 3].map((item) => (
            <Box
              key={item}
              sx={{
                p: { xs: 1.5, sm: 2 },
                minHeight: { xs: 96, sm: 112 },
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
                boxShadow: (theme) =>
                  `0 8px 28px ${alpha(theme.palette.common.black, 0.03)}`,
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
              >
                <Box sx={componentStyles.responsiveContentWidth}>
                  <Skeleton height={15} width="82%" sx={placeholderSx} />
                  <Skeleton height={30} width="48%" sx={placeholderSx} />
                </Box>
                <Skeleton
                  variant="rounded"
                  width={36}
                  height={36}
                  sx={placeholderSx}
                />
              </Stack>
              <Skeleton
                height={12}
                width="55%"
                sx={{ ...placeholderSx, mt: 1 }}
              />
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            overflow: "hidden",
            borderRadius: 3,
            border: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            boxShadow: (theme) =>
              `0 10px 34px ${alpha(theme.palette.common.black, 0.035)}`,
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            gap={1.5}
            sx={componentStyles.sectionHeader}
          >
            <Box sx={componentStyles.primaryResponsiveContentWidth}>
              <Skeleton height={20} width="76%" sx={placeholderSx} />
              <Skeleton height={13} width="100%" sx={placeholderSx} />
            </Box>
            <Stack direction="row" spacing={1} sx={componentStyles.actionGroup}>
              <Skeleton
                variant="rounded"
                height={36}
                sx={{ ...placeholderSx, width: { xs: "100%", sm: 180 } }}
              />
              <Skeleton
                variant="rounded"
                width={38}
                height={36}
                sx={placeholderSx}
              />
            </Stack>
          </Stack>

          <Box sx={componentStyles.pageLoaderSection}>
            {[72, 58, 66, 52, 61].map((width, index) => (
              <Stack
                key={width}
                direction="row"
                alignItems="center"
                spacing={{ xs: 1.25, sm: 2 }}
                sx={{
                  minHeight: 64,
                  borderBottom: index === 4 ? 0 : 1,
                  borderColor: "divider",
                }}
              >
                <Skeleton
                  variant="rounded"
                  width={34}
                  height={34}
                  sx={placeholderSx}
                />
                <Box sx={componentStyles.primaryPageLoaderSection}>
                  <Skeleton
                    height={17}
                    width={`${width}%`}
                    sx={placeholderSx}
                  />
                  <Skeleton
                    height={12}
                    width={`${Math.max(28, width - 24)}%`}
                    sx={placeholderSx}
                  />
                </Box>
                <Skeleton
                  variant="rounded"
                  width={68}
                  height={26}
                  sx={{
                    ...placeholderSx,
                    display: { xs: "none", sm: "block" },
                  }}
                />
                <Skeleton
                  variant="circular"
                  width={28}
                  height={28}
                  sx={placeholderSx}
                />
              </Stack>
            ))}
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};
