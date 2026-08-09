import { useEffect } from "react";

import { useTranslation } from "react-i18next";

import { NAMESPACES } from "../i18n/namespaces";
import { useCurrentPageTitle } from "./useCurrentPageTitle";

export const AppMetadata = () => {
  const { t } = useTranslation(NAMESPACES.layout);
  const page = useCurrentPageTitle();
  const app = t("metadata.appName");

  useEffect(() => {
    document.title = t("metadata.titleTemplate", { page, app });
  }, [app, page, t]);

  return null;
};
