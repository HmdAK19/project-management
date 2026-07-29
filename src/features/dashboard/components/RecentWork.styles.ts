import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: { xs: 2, md: 2.5 }, height: "100%" },
  primaryRecentWorkSection: { mt: 1.5 },
  centeredContent: { py: 6, textAlign: "center", color: "text.secondary" },
  primaryDescriptionText: { mt: 1 },
  responsiveDataGrid: {
    py: 1.5,
    display: "grid",
    gridTemplateColumns: "36px minmax(0,1fr) auto",
    alignItems: "center",
    gap: 1.25,
  },
  memberAvatar: {
    width: 34,
    height: 34,
    fontSize: 13,
    bgcolor: "primary.lighter",
    color: "primary.main",
    fontWeight: 800,
  },
  recentWorkSection: { minWidth: 0 },
  descriptionText: { fontSize: 13 },
  statusBadge: { fontSize: 10, fontWeight: 700 },
} satisfies Record<string, SxProps<Theme>>;
