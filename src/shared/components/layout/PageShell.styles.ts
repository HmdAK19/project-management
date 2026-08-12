import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { minWidth: 0 },
  contentGrid: {
    display: "grid",
    placeItems: "center",
    width: 42,
    height: 42,
    flexShrink: 0,
    borderRadius: 3,
    color: "primary.main",
    bgcolor: (theme) =>
      theme.palette.mode === "dark"
        ? "rgba(56,139,255,.16)"
        : "rgba(255,255,255,.58)",
    border: (theme) => `1px solid ${theme.glass.border}`,
    backdropFilter: "blur(14px) saturate(150%)",
    boxShadow: (theme) => theme.glass.highlight,
  },
  descriptionText: { mt: 0.5, maxWidth: 720 },
  responsiveDataGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, minmax(0, 1fr))",
      lg: "repeat(4, minmax(0, 1fr))",
    },
    gap: { xs: 1.25, md: 2 },
  },
} satisfies Record<string, SxProps<Theme>>;
