import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      lg: "minmax(0, .9fr) minmax(420px, 1.1fr)",
    },
    gap: { xs: 4, lg: 6 },
    alignItems: "center",
  },
  eyebrowGroup: { mb: 2 },
  title: {
    maxWidth: 620,
    fontSize: { xs: "2rem", md: "2.75rem" },
    lineHeight: 1.15,
  },
  description: {
    mt: 2,
    maxWidth: 580,
    fontSize: { xs: 15, md: 17 },
    lineHeight: 1.8,
  },
  actionGroup: { mt: 1.5 },
  previewContainer: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
    gap: 1.25,
    mt: 1.5,
  },
  workspaceOnboardingEmptyStateSection: {
    p: 1.75,
    borderRadius: 2.5,
    border: 1,
    borderColor: "divider",
    bgcolor: "background.paper",
  },
  primaryTitle: { display: "block", mt: 0.25, lineHeight: 1.55 },
} satisfies Record<string, SxProps<Theme>>;
