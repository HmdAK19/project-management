import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: "100%", py: 4 },
  retryContainer: { width: "100%", py: { xs: 1, md: 2 } },
  responsiveContentWidth: { width: "100%", py: { xs: 1, md: 3 } },
  responsiveDataGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
    gap: 1.5,
    mb: 2,
  },
  keyPanel: { p: 1.5, borderRadius: 2.5 },
  primaryResponsiveDataGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(auto-fill, minmax(300px, 1fr))",
    },
    gap: 2,
  },
} satisfies Record<string, SxProps<Theme>>;
