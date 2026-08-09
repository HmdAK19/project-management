import i18n from "i18next";

import type { Namespace } from "@app/i18n/namespaces";

export const translate = (namespace: Namespace, key: string): string =>
  i18n.t(key, { ns: namespace });
