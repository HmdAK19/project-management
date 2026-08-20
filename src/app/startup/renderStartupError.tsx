import "@fontsource-variable/inter";
import "@fontsource-variable/vazirmatn";
import "@/index.css";

import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { createRoot } from "react-dom/client";

import {
  breakpoints,
  componentsOverride,
  createGlassTokens,
  customShadows,
  getFontFamily,
  palette,
  shadows,
  typography,
} from "@app/theme";

import { StartupErrorPage } from "./StartupErrorPage";
import { STARTUP_ERROR_CONTENT } from "./startupErrorContent";
import {
  getStartupColorMode,
  getStartupDirection,
  getStartupLanguage,
} from "./startupPreferences";

export const renderStartupError = () => {
  const root = document.getElementById("root");
  if (!root) return;

  const language = getStartupLanguage();
  const mode = getStartupColorMode();
  const direction = getStartupDirection(language);
  const themeOptions = {
    palette: palette[mode],
    typography: typography(getFontFamily(language)),
    breakpoints,
    shape: { borderRadius: 12 },
    direction,
    shadows: shadows[mode],
    customShadows: customShadows[mode],
    glass: createGlassTokens(mode),
  };
  const theme = createTheme(themeOptions);

  theme.components = componentsOverride(theme);
  document.documentElement.lang = language;
  document.documentElement.dir = direction;

  createRoot(root).render(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <StartupErrorPage
        content={STARTUP_ERROR_CONTENT[language]}
        onRetry={() => window.location.reload()}
      />
    </ThemeProvider>,
  );
};
