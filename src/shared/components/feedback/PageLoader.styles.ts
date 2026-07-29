import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    width: "100%",
    maxWidth: 1500,
    mx: "auto",
    flex: 1,
    p: { xs: 1, sm: 1.5 },
    "@media (prefers-reduced-motion: reduce)": {
      "& .MuiSkeleton-root::after": { animation: "none" },
    },
  },
  descriptionText: {
    position: "absolute",
    width: 1,
    height: 1,
    p: 0,
    m: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: 0,
  },
  secondaryResponsiveContentWidth: { width: { xs: "76%", sm: 330 } },
  responsiveDataGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "repeat(2, minmax(0, 1fr))",
      lg: "repeat(4, minmax(0, 1fr))",
    },
    gap: { xs: 1.25, md: 2 },
  },
  responsiveContentWidth: { width: "60%" },
  sectionHeader: {
    p: { xs: 1.75, sm: 2.25 },
    borderBottom: 1,
    borderColor: "divider",
  },
  primaryResponsiveContentWidth: { width: { xs: "54%", sm: 180 } },
  actionGroup: { width: { xs: "100%", sm: "auto" } },
  pageLoaderSection: { px: { xs: 1.75, sm: 2.25 } },
  primaryPageLoaderSection: { flex: 1 },
} satisfies Record<string, SxProps<Theme>>;
