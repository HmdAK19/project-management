import { alpha, type Theme } from "@mui/material/styles";

import type { TypographyVariant } from "@app/theme";

export const Card = (theme: Theme) => {
  return {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          padding: theme.spacing(2),
          backgroundImage: "none",
          border: `1px solid ${theme.palette.divider}`,
          boxShadow:
            theme.palette.mode === "dark"
              ? "0 14px 40px rgba(0,0,0,.18)"
              : "0 12px 32px rgba(15,23,42,.045)",
          transition:
            "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
          zIndex: 0, // Fix Safari overflow: hidden with border radius
          "&:hover": {
            borderColor: alpha(theme.palette.primary.main, 0.24),
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 18px 48px rgba(0,0,0,.28)"
                : "0 18px 44px rgba(15,23,42,.08)",
          },
        },
      },
    },
    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: { variant: "h6" as TypographyVariant },
        subheaderTypographyProps: {
          variant: "body2" as TypographyVariant,
          color: theme.palette.grey[400],
        },
      },
      styleOverrides: {
        root: {
          padding: 0,
          margin: theme.spacing(0, 0, 1, 0),
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 0,
          "&:last-child": {
            paddingBottom: 0,
          },
        },
      },
    },
  };
};
