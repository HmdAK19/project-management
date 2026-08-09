import { createContext } from "react";

import type { Language, Direction } from "@shared/types";

export interface LanguageContextType {
  lang: Language;
  dir: Direction;
  toggleLanguage: () => void;
  changeLanguage: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);
