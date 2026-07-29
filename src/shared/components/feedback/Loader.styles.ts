import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    width: { xs: 0, md: 248 },
    overflow: "hidden",
    flexShrink: 0,
    borderInlineEnd: { md: 1 },
    borderColor: "divider",
    bgcolor: "background.paper",
    display: { xs: "none", md: "block" },
  },
  loaderSection: { height: "100%", p: 2.5 },
  primaryLoaderSection: { flex: 1 },
  responsiveContentWidth: {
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
  flexibleContent: { minWidth: 0, flex: 1 },
  mainContainer: {
    position: "relative",
    maxWidth: 1440,
    mx: "auto",
    p: { xs: 2, sm: 3, lg: 4 },
  },
  primaryResponsiveContentWidth: { width: { xs: "58%", sm: 280 } },
  responsiveDataGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "repeat(2, minmax(0, 1fr))",
      lg: "repeat(4, minmax(0, 1fr))",
    },
    gap: { xs: 1.5, sm: 2 },
  },
  secondaryResponsiveContentWidth: { width: "60%" },
  compactContentContainer: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      lg: "minmax(0, 1.65fr) minmax(280px, .75fr)",
    },
    gap: 2,
  },
  expandedContentContainer: { width: 150 },
} satisfies Record<string, SxProps<Theme>>;
