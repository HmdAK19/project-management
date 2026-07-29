import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    p: { xs: 2, md: 2.5 },
    height: "100%",
    minHeight: 146,
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  splitContentRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 2,
  },
  descriptionText: { fontWeight: 600, fontSize: 13 },
  description: {
    mt: 0.75,
    fontSize: { xs: 25, lg: 29 },
    lineHeight: 1.2,
    fontWeight: 800,
  },
  alignedContentRow: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: 0.75,
    rowGap: 0.25,
    mt: 2.25,
    minHeight: 22,
  },
} satisfies Record<string, SxProps<Theme>>;
