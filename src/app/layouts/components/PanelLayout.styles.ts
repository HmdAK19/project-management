import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    height: "var(--full-height)",
    width: "100%",
    display: "flex",
    overflow: "hidden",
    transition: "background-color 200ms, color 200ms",
    bgcolor: "transparent",
    position: "relative",
    isolation: "isolate",
    color: "text.primary",
    backgroundImage: (theme) =>
      theme.palette.mode === "dark"
        ? "radial-gradient(circle at 76% -8%, rgba(56,139,255,.17), transparent 34%), radial-gradient(circle at 18% 92%, rgba(124,58,237,.12), transparent 30%)"
        : "radial-gradient(circle at 76% -8%, rgba(0,122,255,.14), transparent 34%), radial-gradient(circle at 18% 92%, rgba(124,58,237,.10), transparent 30%)",
  },
  verticalLayout: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    overflow: "hidden",
    bgcolor: "transparent",
  },
  mainContainer: {
    flex: 1,
    minWidth: 0,
    overflowY: "auto",
    overflowX: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "all 300ms",
  },
  stickyHeader: { position: "sticky", top: 0, zIndex: 1100, flexShrink: 0 },
  content: {
    px: { xs: 1.5, sm: 2.5, md: 3.5, xl: 5 },
    py: { xs: 2, md: 3.5 },
    flex: 1,
    minHeight: 0,
    display: "flex",
    flexDirection: "column",
    position: "relative",
  },
} satisfies Record<string, SxProps<Theme>>;
