import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: { xs: 2, md: 2.5 }, height: "100%" },
  primaryDescriptionText: { fontSize: 13 },
  sectionHeader: {
    mt: 3,
    height: 210,
    display: "flex",
    alignItems: "stretch",
    gap: { xs: 1, sm: 2 },
    borderBottom: 1,
    borderColor: "divider",
  },
  verticalLayout: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 1,
  },
  secondaryDescriptionText: { fontWeight: 700 },
  descriptionText: {
    pb: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "100%",
  },
} satisfies Record<string, SxProps<Theme>>;
