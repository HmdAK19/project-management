import { StrictMode } from "react";

import "@fontsource-variable/inter";
import "@fontsource-variable/vazirmatn";
import "@/index.css";
import { createRoot } from "react-dom/client";

import App from "@app/App.tsx";
import "@app/i18n";
import { AppProviders } from "@app/providers";
import { NetworkStatusNotifications, PwaUpdatePrompt } from "@app/pwa";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders>
      <App />
      <PwaUpdatePrompt />
      <NetworkStatusNotifications />
    </AppProviders>
  </StrictMode>,
);
