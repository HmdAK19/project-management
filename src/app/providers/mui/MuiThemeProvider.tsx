import { useMemo, type ReactNode } from "react";

import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { useColorMode } from "@shared/hooks";
import type { Direction } from "@shared/types";

import {
  breakpoints,
  componentsOverride,
  createGlassTokens,
  customShadows,
  FONT_RTL,
  palette,
  shadows,
  typography,
} from "../../theme";

interface Props {
  children: ReactNode;
  direction: Direction;
}

export const MuiThemeProvider = ({ children, direction }: Props) => {
  const { mode } = useColorMode();

  const themeOptions = useMemo(
    () => ({
      palette: mode === "light" ? palette.light : palette.dark,
      typography: typography(direction === "rtl" ? FONT_RTL : null),
      breakpoints,
      shape: { borderRadius: 12 },
      direction: direction,
      shadows: mode === "light" ? shadows.light : shadows.dark,
      customShadows:
        mode === "light" ? customShadows.light : customShadows.dark,
      glass: createGlassTokens(mode),
    }),
    [direction, mode],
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
