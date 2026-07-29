import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: { xs: 2, md: 2.5 }, height: "100%" },
  descriptionText: { fontSize: 13 },
  alignedContentRow: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    mt: 3,
  },
  centeredContent: { zIndex: 1, textAlign: "center" },
  metricValue: { fontSize: 28, fontWeight: 800 },
  contentGrid: { display: "grid", gap: 1.25, minWidth: 140 },
  splitContentRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 3,
  },
} satisfies Record<string, SxProps<Theme>>;
