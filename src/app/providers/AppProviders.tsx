import type { ReactNode } from "react";

import { AuthProvider } from "@features/auth";

import { LanguageProvider } from "./language";
import { MuiProviders } from "./mui";
import { PersianDateProvider } from "./PersianDateProvider";
import { ReactQueryProvider } from "./ReactQueryProvider";
import { ReduxProvider } from "./ReduxProvider";
import { ToastProvider } from "./toast";

interface Props {
  children: ReactNode;
}

export const AppProviders = ({ children }: Props) => {
  return (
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
  );
};
