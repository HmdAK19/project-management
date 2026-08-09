import { useEffect } from "react";

import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

import { NAMESPACES } from "@app/i18n/namespaces";

import { resolveRouteTitleKey } from "./routeTitle";

export const AppMetadata = () => {
  const { pathname } = useLocation();
  const { t } = useTranslation(NAMESPACES.layout);
  const titleKey = resolveRouteTitleKey(pathname);
  const page = t(titleKey ?? "metadata.pages.default");
  const app = t("metadata.appName");

  useEffect(() => {
    document.title = t("metadata.titleTemplate", { page, app });
  }, [app, page, t]);

  return null;
};
