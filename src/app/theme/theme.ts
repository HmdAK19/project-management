import { createTheme, type ThemeOptions } from "@mui/material/styles";
import type { Direction, Mode } from "@shared/types";

export const getTheme = (mode: Mode, direction: Direction) => {
  const isLight = mode === "light";

  const commonSettings: ThemeOptions = {
    direction,
    typography: {
      fontFamily:
        direction === "rtl"
          ? "Vazirmatn, Roboto, sans-serif"
          : "Roboto, sans-serif",
      fontSize: 14,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          root: {
            "--full-height": "100vh",
          },
          "@supports (height: 100dvh)": {
            ":root": {
              "--full-height": "100dvh",
            },
          },
          body: {
            margin: 0,
            backgroundColor: isLight ? "#fafafa" : "#121212",
            color: isLight ? "#000" : "#fff",
            transition: "background-color 0.3s ease, color 0.3s ease",
          },
          a: {
            textDecoration: "none",
            color: "inherit",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  };

  const palette = {
    mode,
    primary: {
      main: isLight ? "#1976d2" : "#90caf9",
    },
    secondary: {
      main: isLight ? "#dc004e" : "#ce93d8",
    },
    background: {
      default: isLight ? "#fafafa" : "#121212",
      paper: isLight ? "#fff" : "#1e1e1e",
    },
    text: {
      primary: isLight ? "#000" : "#fff",
      secondary: isLight ? "#555" : "#ccc",
    },
  };

  return createTheme({
    ...commonSettings,
    palette,
  });
};
