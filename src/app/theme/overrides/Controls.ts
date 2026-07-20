import { alpha, type Theme } from "@mui/material/styles";

export const Controls = (theme: Theme) => ({
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        textTransform: "none" as const,
        transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  MuiPaper: {
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: {
        backgroundImage: "none",
        transition: "box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  MuiChip: {
    styleOverrides: { root: { borderRadius: 8, fontWeight: 700 } },
  },
  MuiDialog: {
    styleOverrides: {
      root: {
        "& .MuiBackdrop-root": {
          backdropFilter: "blur(4px)",
          backgroundColor: theme.palette.mode === "dark" ? "rgba(0,0,0,0.50)" : "rgba(0,0,0,0.30)",
        },
      },
      paper: {
        backgroundImage: "none",
        borderRadius: 16,
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: theme.shadows[4],
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 10,
        backgroundColor: theme.palette.background.input,
        transition: "all 200ms ease",
        "&.Mui-focused": { backgroundColor: theme.palette.background.inputFocused },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.primary.main,
          boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
        },
      },
    },
  },
  MuiSelect: { styleOverrides: { root: { borderRadius: 10 } } },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        borderRadius: 8,
        fontSize: "0.6875rem",
        fontWeight: 600,
        backdropFilter: "blur(8px)",
        backgroundColor: theme.palette.mode === "dark" ? "rgba(20,26,35,0.92)" : "rgba(23,43,77,0.92)",
      },
    },
  },
  MuiSnackbarContent: { styleOverrides: { root: { borderRadius: 10 } } },
});
