import type { ReactNode } from "react";
import { ReactQueryProvider } from "@app/providers/ReactQueryProvider";
import { MuiProviders } from "@app/providers/mui";
import { LanguageProvider } from "@app/providers/language/LanguageProvider";
import { ToastProvider } from "@app/providers/toast/ToastProvider";

interface Props {
  children: ReactNode;
}

export const AppProviders = ({ children }: Props) => {
  return (
    // <I18nProvider>
    <LanguageProvider>
      <MuiProviders>
        <ReactQueryProvider>
          <ToastProvider>{children}</ToastProvider>
        </ReactQueryProvider>
      </MuiProviders>
    </LanguageProvider>
    // </I18nProvider>
  );
};
