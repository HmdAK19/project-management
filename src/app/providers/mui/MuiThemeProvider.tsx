import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { useColorMode } from "@shared/hooks/useColorMode";
import { getTheme } from "@app/theme/theme";
import type { ReactNode } from "react";
import type { Direction } from "@shared/types";

interface Props {
  children: ReactNode;
  direction: Direction;
}

export const MuiThemeProvider = ({ children, direction }: Props) => {
  const { mode } = useColorMode();
  const theme = getTheme(mode, direction);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
