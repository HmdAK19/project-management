import type { ReactNode } from "react";

import { MuiProviders } from "./mui";
import { LanguageProvider } from "./language";
import { ToastProvider } from "./toast";
import { AuthProvider } from "@/features/auth";
import { ReactQueryProvider } from "./ReactQueryProvider";
import { ReduxProvider } from "./ReduxProvider";
import { PersianDateProvider } from "./PersianDateProvider";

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
