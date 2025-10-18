import type { ReactNode } from "react";
import { MuiThemeProvider } from "@app/providers/mui/MuiThemeProvider";
import { ColorModeProvider } from "@app/providers/mui/ColorModeProvider";
import { MuiCacheProvider } from "@app/providers/mui/MuiCacheProvider";
import { getDirection } from "@shared/utils/direction";
import { useLanguage } from "@shared/hooks/useLanguage";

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
