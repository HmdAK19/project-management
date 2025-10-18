import type { Language } from "@/shared/types";
import { useMemo, useState, useEffect } from "react";
import { LanguageContext } from "@app/providers/language/languageContext";
import type { LanguageContextType } from "@app/providers/language/languageContext";

export const LanguageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [lang, setLang] = useState<Language>("fa");

  const dir = lang === "fa" ? "rtl" : "ltr";

  const toggleLanguage = () => setLang((prev) => (prev === "fa" ? "en" : "fa"));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value: LanguageContextType = useMemo(
    () => ({ lang, dir, toggleLanguage }),
    [lang, dir]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
