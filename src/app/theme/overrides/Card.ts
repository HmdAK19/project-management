import type { Theme } from "@mui/material/styles";
import type { TypographyVariant } from "@app/theme/types";

export const Card = (theme: Theme) => {
  return {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 15,
          padding: theme.spacing(1.5),
          boxShadow: theme.shadows[3],
          zIndex: 0, // Fix Safari overflow: hidden with border radius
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
