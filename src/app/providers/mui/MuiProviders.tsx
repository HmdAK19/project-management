import type { ReactNode } from "react";

import { getDirection } from "@shared/utils/direction";
import { useLanguage } from "@shared/hooks/useLanguage";
import { MuiThemeProvider } from "./MuiThemeProvider";
import { ColorModeProvider } from "./ColorModeProvider";
import { MuiCacheProvider } from "./MuiCacheProvider";

interface Props {
  children: ReactNode;
}

export const MuiProviders = ({ children }: Props) => {
  const { lang } = useLanguage();
  const direction = getDirection(lang);

  return (
    <ColorModeProvider>
      <MuiCacheProvider direction={direction}>
        <MuiThemeProvider direction={direction}>{children}</MuiThemeProvider>
      </MuiCacheProvider>
    </ColorModeProvider>
  );
};
