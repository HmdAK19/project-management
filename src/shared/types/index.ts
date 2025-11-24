import type { SUPPORTED_LANGUAGES } from "@shared/constants/language";

export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export type Direction = "rtl" | "ltr";

export type BreakpointValues = {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
};

export type FormMode = "create" | "edit";
