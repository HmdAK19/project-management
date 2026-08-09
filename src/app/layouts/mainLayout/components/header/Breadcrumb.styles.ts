import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    minWidth: 0,
    flex: 1,
    justifyContent: "flex-start",
  },
  projectName: {
    fontWeight: 600,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: { xs: 120, sm: "none" },
    color: "text.secondary",
  },
  pageName: {
    fontWeight: 800,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: { xs: 120, sm: "none" },
    color: "text.primary",
  },
  projectNameContainer: {
    display: { xs: "none", sm: "block" },
    flexShrink: 0,
  },
  mobileBreadcrumbs: { display: { xs: "block", sm: "none" }, flexShrink: 0 },
  statusBadge: {
    display: { xs: "none", lg: "inline-flex" },
    height: 23,
    fontSize: 10,
    fontWeight: 800,
    ms: 0.75,
  },
} satisfies Record<string, SxProps<Theme>>;
