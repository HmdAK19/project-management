import type { Direction, Language } from "@/shared/types";

import { RTL_LANGUAGES } from "@shared/constants/language";

export const getDirection = (lang: Language): Direction => {
  return RTL_LANGUAGES.includes(lang) ? "rtl" : "ltr";
};
