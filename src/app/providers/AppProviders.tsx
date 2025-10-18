import type { ReactNode } from "react";
import { ReactQueryProvider } from "@app/providers/ReactQueryProvider";
import { MuiProviders } from "@app/providers/mui";
import { LanguageProvider } from "@app/providers/language/LanguageProvider";

interface Props {
  children: ReactNode;
}

export const AppProviders = ({ children }: Props) => {
  return (
    // <I18nProvider>
    <LanguageProvider>
      <MuiProviders>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </MuiProviders>
    </LanguageProvider>
    // </I18nProvider>
  );
};
