import { useMemo, useState, useEffect, useCallback } from "react";

import type { Language } from "@shared/types";
import { DEFAULT_LANGUAGE } from "@shared/constants/language";
import { getDirection } from "@shared/utils/direction";
import i18n from "@app/i18n";
import { LanguageContext, type LanguageContextType } from "./languageContext";

const LANGUAGE_STORAGE_KEY = "app-language";

const getInitialLanguage = (): Language => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === "fa" || stored === "en") return stored;
  } catch {
    // localStorage may be unavailable
  }
  return DEFAULT_LANGUAGE;
};

export const LanguageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  const dir = getDirection(lang);

  const changeLanguage = useCallback((next: Language) => {
    setLang(next);
    void i18n.changeLanguage(next);

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLanguage = useCallback(
    () => changeLanguage(lang === "fa" ? "en" : "fa"),
    [changeLanguage, lang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;

    if (i18n.language !== lang) void i18n.changeLanguage(lang);
  }, [lang, dir]);

  const value: LanguageContextType = useMemo(
    () => ({ lang, dir, toggleLanguage, changeLanguage }),
    [changeLanguage, dir, lang, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
