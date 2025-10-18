import type { SUPPORTED_LANGUAGES } from "@shared/constants/language";

export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export type Direction = "rtl" | "ltr";
export type Mode = "light" | "dark";
