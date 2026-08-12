import { useMemo, type ReactNode } from "react";

import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { useColorMode } from "@shared/hooks";
import type { Direction, Language } from "@shared/types";

import {
  breakpoints,
  componentsOverride,
  createGlassTokens,
  customShadows,
  getFontFamily,
  palette,
  shadows,
  typography,
} from "../../theme";

interface Props {
  children: ReactNode;
  direction: Direction;
  language: Language;
}

export const MuiThemeProvider = ({ children, direction, language }: Props) => {
  const { mode } = useColorMode();

  const themeOptions = useMemo(
    () => ({
      palette: mode === "light" ? palette.light : palette.dark,
      typography: typography(getFontFamily(language)),
      breakpoints,
      shape: { borderRadius: 12 },
      direction: direction,
      shadows: mode === "light" ? shadows.light : shadows.dark,
      customShadows:
        mode === "light" ? customShadows.light : customShadows.dark,
      glass: createGlassTokens(mode),
    }),
    [direction, language, mode],
  );

  const theme = createTheme(themeOptions);
  theme.components = componentsOverride(theme);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
