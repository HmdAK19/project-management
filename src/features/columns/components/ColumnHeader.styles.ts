import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { display: "flex", alignItems: "center", gap: 1.5 },
  sectionTitle: {
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "text.primary",
  },
  centeredContent: {
    bgcolor: "action.hover",
    px: 1,
    py: 0.25,
    borderRadius: 1,
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "text.secondary",
    minWidth: 24,
    textAlign: "center",
  },
  alignedContentRow: { display: "flex", alignItems: "center", gap: 0.5 },
  iconAction: {
    color: "text.secondary",
    "&:hover": { color: "primary.main", bgcolor: "action.hover" },
  },
  primaryIconAction: {
    color: "text.secondary",
    "&:hover": { color: "text.primary", bgcolor: "action.hover" },
  },
  editMenuItem: { gap: 1.5, fontSize: "0.875rem" },
  destructiveMenuItem: { gap: 1.5, fontSize: "0.875rem", color: "error.main" },
} satisfies Record<string, SxProps<Theme>>;
