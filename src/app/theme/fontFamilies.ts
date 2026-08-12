import type { Language } from "@shared/types";

export const FONT_FAMILIES = {
  latin: '"Inter Variable", Inter, system-ui, -apple-system, sans-serif',
  persian:
    '"Vazirmatn Variable", Vazirmatn, Tahoma, system-ui, sans-serif',
} as const;

export const getFontFamily = (language: Language): string =>
  language === "fa" ? FONT_FAMILIES.persian : FONT_FAMILIES.latin;
