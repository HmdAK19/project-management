import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    position: "relative",
    overflow: "hidden",
    p: { xs: 2, md: 3 },
    borderRadius: 4,
  },
  decoration: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(135deg, rgba(37,99,235,.10), transparent 65%)",
    pointerEvents: "none",
  },
  icon: {
    display: "grid",
    placeItems: "center",
    width: 48,
    height: 48,
    borderRadius: 3,
    color: "primary.main",
    bgcolor: "primary.lighter",
  },
} satisfies Record<string, SxProps<Theme>>;
