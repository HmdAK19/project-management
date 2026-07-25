import type { ReactNode } from "react";
import { Box, Stack, Typography } from "@mui/material";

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
    <Stack direction="row" spacing={1.5} alignItems="flex-start" sx={{ minWidth: 0 }}>
      {icon && (
        <Box
          aria-hidden
          sx={{
            display: "grid",
            placeItems: "center",
            width: 42,
            height: 42,
            flexShrink: 0,
            borderRadius: 3,
            color: "primary.main",
            bgcolor: "primary.lighter",
          }}
        >
          {icon}
        </Box>
      )}
      <Box sx={{ minWidth: 0 }}>
        {eyebrow && (
          <Typography variant="overline" color="primary.main">{eyebrow}</Typography>
        )}
        <Typography component="h1" variant="h4">{title}</Typography>
        {description && (
          <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5, maxWidth: 720 }}>
            {description}
          </Typography>
        )}
      </Box>
    </Stack>
    {actions && <Stack direction="row" gap={1} flexWrap="wrap">{actions}</Stack>}
  </Stack>
);

export const MetricGrid = ({ children }: { children: ReactNode }) => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: {
        xs: "1fr",
        sm: "repeat(2, minmax(0, 1fr))",
        lg: "repeat(4, minmax(0, 1fr))",
      },
      gap: { xs: 1.25, md: 2 },
    }}
  >
    {children}
  </Box>
);
