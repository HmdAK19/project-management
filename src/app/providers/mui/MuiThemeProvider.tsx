import { useMemo, type ReactNode } from "react";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

import { useColorMode } from "@shared/hooks/useColorMode";
import type { Direction } from "@shared/types";
import {
  breakpoints,
  componentsOverride,
  customShadows,
  FONT_RTL,
  palette,
  shadows,
  typography,
} from "@app/theme";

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
