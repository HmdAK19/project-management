import type { ColorMode } from "@app/theme";
import type { Direction, Language } from "@shared/types";

const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const getStartupLanguage = (): Language => {
  const stored = readStorage("app-language");
  if (stored === "fa" || stored === "en") return stored;

  return navigator.language.toLowerCase().startsWith("fa") ? "fa" : "en";
};

export const getStartupColorMode = (): ColorMode => {
  const stored = readStorage("color-mode");
  if (stored === "light" || stored === "dark") return stored;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const getStartupDirection = (language: Language): Direction =>
  language === "fa" ? "rtl" : "ltr";
