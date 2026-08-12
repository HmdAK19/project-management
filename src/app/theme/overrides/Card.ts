import { alpha, type Theme } from "@mui/material/styles";

import type { TypographyVariant } from "..";

export const Card = (theme: Theme) => {
  return {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          padding: theme.spacing(2),
          backgroundColor: theme.glass.surface,
          backgroundImage:
            "linear-gradient(145deg, rgba(255,255,255,.08), transparent 46%)",
          border: `1px solid ${theme.glass.border}`,
          backdropFilter: theme.glass.blur,
          WebkitBackdropFilter: theme.glass.blur,
          boxShadow: theme.glass.shadow,
          transition:
            "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
          zIndex: 0, // Fix Safari overflow: hidden with border radius
          "&:hover": {
            borderColor: alpha(theme.palette.primary.main, 0.3),
            boxShadow: theme.glass.shadowHover,
            transform: "translateY(-2px)",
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
