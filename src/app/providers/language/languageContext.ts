import type { Language, Direction } from "@/shared/types";
import { createContext } from "react";

export interface LanguageContextType {
  lang: Language;
  dir: Direction;
  toggleLanguage: () => void;
  changeLanguage: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);
