import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/index.css";
import "@app/i18n";
import App from "@app/App.tsx";
import { AppProviders } from "@app/providers/AppProviders.tsx";
import { PwaUpdatePrompt } from "@app/pwa";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders>
      <App />
      <PwaUpdatePrompt />
    </AppProviders>
  </StrictMode>
);
