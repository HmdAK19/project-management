export interface RuntimeConfig {
  apiBaseUrl: string;
}

declare global {
  interface Window {
    __APP_CONFIG__?: RuntimeConfig;
  }
}

const isRuntimeConfig = (value: unknown): value is RuntimeConfig => {
  if (typeof value !== "object" || value === null) return false;

  const { apiBaseUrl } = value as Record<string, unknown>;
  return typeof apiBaseUrl === "string" && apiBaseUrl.trim().length > 0;
};

export const getRuntimeConfig = (): RuntimeConfig => {
  if (!window.__APP_CONFIG__) {
    throw new Error("Runtime configuration has not been loaded.");
  }

  return window.__APP_CONFIG__;
};

export const loadRuntimeConfig = async (): Promise<void> => {
  const response = await fetch("/config.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Runtime config request failed with ${response.status}.`);
  }

  const config: unknown = await response.json();
  if (!isRuntimeConfig(config)) {
    throw new Error(
      'Runtime config must contain a non-empty "apiBaseUrl" string.',
    );
  }

  window.__APP_CONFIG__ = {
    ...config,
    apiBaseUrl: config.apiBaseUrl.trim(),
  };
};
