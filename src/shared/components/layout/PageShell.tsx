import type { ReactNode } from "react";

import { Box, Stack, Typography } from "@mui/material";

import { componentStyles } from "./PageShell.styles";

interface PageShellProps {
  children: ReactNode;
  width?: "content" | "wide" | "full";
}

const widths = { content: 1120, wide: 1440, full: "none" } as const;

export const PageShell = ({ children, width = "wide" }: PageShellProps) => (
  <Box
    component="section"
    sx={{
      width: "100%",
      maxWidth: widths[width],
      mx: "auto",
      pb: { xs: 3, md: 5 },
      display: "flex",
      flexDirection: "column",
      gap: { xs: 2, md: 3 },
    }}
  >
    {children}
  </Box>
);

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
}

export const PageHeader = ({
  title,
  description,
  eyebrow,
  icon,
  actions,
}: PageHeaderProps) => (
  <Stack
    component="header"
    direction={{ xs: "column", sm: "row" }}
    justifyContent="space-between"
    alignItems={{ xs: "stretch", sm: "center" }}
    gap={2}
  >
    <Stack
      direction="row"
      spacing={1.5}
      alignItems="flex-start"
      sx={componentStyles.root}
    >
      {icon && (
        <Box aria-hidden sx={componentStyles.contentGrid}>
          {icon}
        </Box>
      )}
      <Box sx={componentStyles.root}>
        {eyebrow && (
          <Typography variant="overline" color="primary.main">
            {eyebrow}
          </Typography>
        )}
        <Typography component="h1" variant="h4">
          {title}
        </Typography>
        {description && (
          <Typography
            color="text.secondary"
            variant="body2"
            sx={componentStyles.descriptionText}
          >
            {description}
          </Typography>
        )}
      </Box>
    </Stack>
    {actions && (
      <Stack direction="row" gap={1} flexWrap="wrap">
        {actions}
      </Stack>
    )}
  </Stack>
);

export const MetricGrid = ({ children }: { children: ReactNode }) => (
  <Box sx={componentStyles.responsiveDataGrid}>{children}</Box>
);
