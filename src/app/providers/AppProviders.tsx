import type { ReactNode } from "react";
import { ReactQueryProvider } from "@app/providers/ReactQueryProvider";
import { MuiProviders } from "@app/providers/mui";
import { LanguageProvider } from "@app/providers/language/LanguageProvider";
import { ToastProvider } from "@app/providers/toast/ToastProvider";
import { AuthProvider } from "@/features/auth/context/AuthProvider";
import { ReduxProvider } from "@app/providers/ReduxProvider";
import { PersianDateProvider } from "@app/providers/PersianDateProvider";

interface Props {
  children: ReactNode;
}

export const AppProviders = ({ children }: Props) => {
  return (
    // <I18nProvider>
    <LanguageProvider>
      <MuiProviders>
        <PersianDateProvider>
          <ToastProvider>
            <ReactQueryProvider>
              <ReduxProvider>
                <AuthProvider>{children}</AuthProvider>
              </ReduxProvider>
            </ReactQueryProvider>
          </ToastProvider>
        </PersianDateProvider>
      </MuiProviders>
    </LanguageProvider>
    // </I18nProvider>
  );
};
