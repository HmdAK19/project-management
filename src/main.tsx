import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import "@/index.css";
import App from "@app/App.tsx";
import "@app/i18n";
import { AppProviders } from "@app/providers";
import { PwaUpdatePrompt } from "@app/pwa";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders>
      <App />
      <PwaUpdatePrompt />
    </AppProviders>
  </StrictMode>,
);
