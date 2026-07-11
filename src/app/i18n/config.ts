import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { DEFAULT_LANGUAGE } from "@shared/constants/language";
import { NAMESPACES } from "./namespaces";

import { en as commonEn, fa as commonFa } from "@shared/locales";
import { en as layoutEn, fa as layoutFa } from "@app/layouts/locales";
import { en as authEn, fa as authFa } from "@features/auth/locales";
// import { en as projectEn, fa as projectFa } from "@features/projects/locales";
// import { en as boardEn, fa as boardFa } from "@features/boards/locales";
// import { en as columnEn, fa as columnFa } from "@features/columns/locales";

export const resources = {
  en: {
    [NAMESPACES.common]: commonEn,
    [NAMESPACES.layout]: layoutEn,
    [NAMESPACES.auth]: authEn,
    // [NAMESPACES.project]: projectEn,
    // [NAMESPACES.board]: boardEn,
    // [NAMESPACES.column]: columnEn,
  },
  fa: {
    [NAMESPACES.common]: commonFa,
    [NAMESPACES.layout]: layoutFa,
    [NAMESPACES.auth]: authFa,
    // [NAMESPACES.project]: projectFa,
    // [NAMESPACES.board]: boardFa,
    // [NAMESPACES.column]: columnFa,
  },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  defaultNS: NAMESPACES.common,
  ns: Object.values(NAMESPACES),
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
});

export default i18n;
