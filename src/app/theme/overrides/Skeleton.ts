import { alpha, type Theme } from "@mui/material/styles";

export const Skeleton = (theme: Theme) => ({
  MuiSkeleton: {
    defaultProps: {
      animation: "wave" as const,
    },
    styleOverrides: {
      root: {
        backgroundColor: alpha(theme.palette.primary.main, 0.085),
        "&::after": {
          background: `linear-gradient(90deg, transparent, ${alpha(
            theme.palette.common.white,
            theme.palette.mode === "dark" ? 0.1 : 0.5,
          )}, transparent)`,
        },
        "@media (prefers-reduced-motion: reduce)": {
          animation: "none",
          "&::after": { animation: "none" },
        },
      },
      rounded: {
        borderRadius:
          typeof theme.shape.borderRadius === "number"
            ? theme.shape.borderRadius * 2
            : theme.shape.borderRadius,
      },
      circular: {
        backgroundColor: alpha(theme.palette.primary.main, 0.12),
      },
    },
  },
});
