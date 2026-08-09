import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { en as layoutEn, fa as layoutFa } from "@app/layouts/locales";
import { en as activityEn, fa as activityFa } from "@features/activity/locales";
import {
  en as analyticsEn,
  fa as analyticsFa,
} from "@features/analytics/locales";
import { en as authEn, fa as authFa } from "@features/auth/locales";
import { en as backlogEn, fa as backlogFa } from "@features/backlog/locales";
import { en as boardEn, fa as boardFa } from "@features/boards/locales";
import { en as columnEn, fa as columnFa } from "@features/columns/locales";
import {
  en as dashboardEn,
  fa as dashboardFa,
} from "@features/dashboard/locales";
import {
  en as documentsEn,
  fa as documentsFa,
} from "@features/documents/locales";
import { en as issuesEn, fa as issuesFa } from "@features/issues/locales";
import { en as membersEn, fa as membersFa } from "@features/members/locales";
import { en as projectEn, fa as projectFa } from "@features/projects/locales";
import { en as settingsEn, fa as settingsFa } from "@features/settings/locales";
import { en as sprintsEn, fa as sprintsFa } from "@features/sprints/locales";
import { en as tasksEn, fa as tasksFa } from "@features/tasks/locales";
import { en as timelineEn, fa as timelineFa } from "@features/timeline/locales";
import { en as usersEn, fa as usersFa } from "@features/users/locales";
import { DEFAULT_LANGUAGE } from "@shared/constants/language";
import { en as commonEn, fa as commonFa } from "@shared/locales";

import { NAMESPACES } from "./namespaces";

export const resources = {
  en: {
    [NAMESPACES.common]: commonEn,
    [NAMESPACES.layout]: layoutEn,
    [NAMESPACES.auth]: authEn,
    [NAMESPACES.project]: projectEn,
    [NAMESPACES.board]: boardEn,
    [NAMESPACES.column]: columnEn,
    [NAMESPACES.activity]: activityEn,
    [NAMESPACES.analytics]: analyticsEn,
    [NAMESPACES.backlog]: backlogEn,
    [NAMESPACES.dashboard]: dashboardEn,
    [NAMESPACES.documents]: documentsEn,
    [NAMESPACES.issues]: issuesEn,
    [NAMESPACES.members]: membersEn,
    [NAMESPACES.settings]: settingsEn,
    [NAMESPACES.sprints]: sprintsEn,
    [NAMESPACES.tasks]: tasksEn,
    [NAMESPACES.timeline]: timelineEn,
    [NAMESPACES.users]: usersEn,
  },
  fa: {
    [NAMESPACES.common]: commonFa,
    [NAMESPACES.layout]: layoutFa,
    [NAMESPACES.auth]: authFa,
    [NAMESPACES.project]: projectFa,
    [NAMESPACES.board]: boardFa,
    [NAMESPACES.column]: columnFa,
    [NAMESPACES.activity]: activityFa,
    [NAMESPACES.analytics]: analyticsFa,
    [NAMESPACES.backlog]: backlogFa,
    [NAMESPACES.dashboard]: dashboardFa,
    [NAMESPACES.documents]: documentsFa,
    [NAMESPACES.issues]: issuesFa,
    [NAMESPACES.members]: membersFa,
    [NAMESPACES.settings]: settingsFa,
    [NAMESPACES.sprints]: sprintsFa,
    [NAMESPACES.tasks]: tasksFa,
    [NAMESPACES.timeline]: timelineFa,
    [NAMESPACES.users]: usersFa,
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
