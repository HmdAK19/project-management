import { alpha, type Theme } from "@mui/material/styles";

export const Controls = (theme: Theme) => ({
  MuiButton: {
    styleOverrides: {
      root: {
        minHeight: 40,
        borderRadius: 11,
        paddingInline: theme.spacing(2),
        fontWeight: 750,
        textTransform: "none" as const,
        transition:
          "transform 160ms ease, box-shadow 160ms ease, background-color 160ms ease",
        "&:active": { transform: "translateY(1px)" },
        "&.Mui-focusVisible": {
          boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.22)}`,
        },
        "&.MuiButton-loading.MuiButton-contained": {
          backgroundColor: "var(--variant-containedBg)",
        },
        "&.MuiButton-contained .MuiButton-loadingIndicator": {
          color: "var(--variant-containedColor)",
          filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.24))",
        },
        "&.MuiButton-outlined .MuiButton-loadingIndicator": {
          color: "var(--variant-outlinedColor)",
        },
        "&.MuiButton-text .MuiButton-loadingIndicator": {
          color: "var(--variant-textColor)",
        },
      },
      containedPrimary: {
        boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.22)}`,
        "&:hover": {
          boxShadow: `0 10px 26px ${alpha(theme.palette.primary.main, 0.3)}`,
        },
      },
    },
  },
  MuiPaper: {
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: {
        backgroundImage:
          "linear-gradient(145deg, rgba(255,255,255,.055), transparent 52%)",
        borderColor: theme.glass.border,
        transition: "box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { borderRadius: 9, fontWeight: 700, minHeight: 26 },
    },
  },
  MuiDialog: {
    styleOverrides: {
      root: {
        "& .MuiBackdrop-root": {
          backdropFilter: "blur(4px)",
          backgroundColor:
            theme.palette.mode === "dark"
              ? "rgba(0,0,0,0.50)"
              : "rgba(0,0,0,0.30)",
        },
      },
      paper: {
        backgroundImage: "linear-gradient(145deg, rgba(255,255,255,.08), transparent 52%)",
        borderRadius: 22,
        backgroundColor: theme.glass.surfaceStrong,
        border: `1px solid ${theme.glass.borderStrong}`,
        backdropFilter: theme.glass.blur,
        WebkitBackdropFilter: theme.glass.blur,
        boxShadow: theme.glass.shadowHover,
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        backgroundColor: theme.palette.background.input,
        backdropFilter: "blur(14px) saturate(140%)",
        transition: "all 200ms ease",
        "&.Mui-focused": {
          backgroundColor: theme.palette.background.inputFocused,
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.primary.main,
          boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
        },
      },
    },
  },
  MuiSelect: { styleOverrides: { root: { borderRadius: 10 } } },
  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: 11,
        transition: "background-color 160ms ease, transform 160ms ease",
        "&:active": { transform: "scale(.96)" },
        "&.Mui-focusVisible": {
          boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.22)}`,
        },
      },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: {
        marginTop: 6,
        padding: 6,
        borderRadius: 14,
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.glass.surfaceStrong,
        backdropFilter: theme.glass.blur,
        WebkitBackdropFilter: theme.glass.blur,
        boxShadow: theme.glass.shadow,
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: { minHeight: 40, borderRadius: 9, marginBlock: 2 },
    },
  },
  MuiTabs: {
    styleOverrides: {
      root: {
        minHeight: 42,
        padding: 4,
        borderRadius: 12,
        backgroundColor: alpha(theme.palette.text.secondary, 0.06),
      },
      indicator: { height: 0 },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        minHeight: 34,
        borderRadius: 9,
        textTransform: "none" as const,
        "&.Mui-selected": {
          backgroundColor: theme.palette.background.paper,
          boxShadow: theme.shadows[1],
        },
      },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      head: {
        color: theme.palette.text.secondary,
        fontSize: 12,
        fontWeight: 800,
        textTransform: "uppercase" as const,
        letterSpacing: ".04em",
        backgroundColor: alpha(theme.palette.text.secondary, 0.035),
      },
      root: { borderColor: theme.palette.divider },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        borderRadius: 8,
        fontSize: "0.6875rem",
        fontWeight: 600,
        backdropFilter: "blur(8px)",
        backgroundColor:
          theme.palette.mode === "dark"
            ? "rgba(20,26,35,0.92)"
            : "rgba(23,43,77,0.92)",
      },
    },
  },
  MuiSnackbarContent: { styleOverrides: { root: { borderRadius: 10 } } },
});
