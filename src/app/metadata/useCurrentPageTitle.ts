import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

import { NAMESPACES } from "../i18n/namespaces";
import { resolveRouteTitleKey } from "./routeTitle";

const DEFAULT_PAGE_TITLE_KEY = "metadata.pages.default";

export const useCurrentPageTitle = (): string => {
  const { pathname } = useLocation();
  const { t } = useTranslation(NAMESPACES.layout);
  const titleKey = resolveRouteTitleKey(pathname) ?? DEFAULT_PAGE_TITLE_KEY;

  return t(titleKey);
};
