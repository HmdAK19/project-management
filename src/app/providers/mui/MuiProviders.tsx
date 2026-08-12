import type { ReactNode } from "react";

import { useLanguage } from "@shared/hooks";
import { getDirection } from "@shared/utils";

import { ColorModeProvider } from "./ColorModeProvider";
import { MuiCacheProvider } from "./MuiCacheProvider";
import { MuiThemeProvider } from "./MuiThemeProvider";

interface Props {
  children: ReactNode;
}

export const MuiProviders = ({ children }: Props) => {
  const { lang } = useLanguage();
  const direction = getDirection(lang);

  return (
    <ColorModeProvider>
      <MuiCacheProvider direction={direction}>
        <MuiThemeProvider direction={direction} language={lang}>
          {children}
        </MuiThemeProvider>
      </MuiCacheProvider>
    </ColorModeProvider>
  );
};
