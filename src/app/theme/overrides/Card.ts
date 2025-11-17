import type { Theme } from "@mui/material/styles";
import type { CSSPosition } from "../types";

export const Card = (theme: Theme) => {
  return {
    MuiCard: {
      styleOverrides: {
        root: {
          position: "relative" as CSSPosition,
          borderRadius: "12px",
          padding: theme.spacing(2),
          backgroundImage: "none",
          zIndex: 0, // Fix Safari overflow: hidden with border radius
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
