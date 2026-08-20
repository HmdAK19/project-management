import { loadRuntimeConfig } from "@shared/config/runtimeConfig";

const startApplication = async () => {
  try {
    await loadRuntimeConfig();
    await import("./main");
  } catch (error: unknown) {
    if (import.meta.env.DEV) {
      console.error("Application startup failed.", error);
    } else {
      console.error("Application startup failed.");
    }

    const { renderStartupError } = await import(
      "@app/startup/renderStartupError"
    );

    renderStartupError();
  }
};

void startApplication();
