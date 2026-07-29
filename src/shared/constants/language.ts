import type { Language } from "@shared/types";

export const SUPPORTED_LANGUAGES = ["en", "fa"] as const;
export const RTL_LANGUAGES = ["fa", "ar", "he"];
export const DEFAULT_LANGUAGE: Language = "fa";
export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  fa: "فارسی",
};
