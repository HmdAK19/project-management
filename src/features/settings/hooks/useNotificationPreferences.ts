import { useCallback, useState } from "react";

import type { NotificationPreferences } from "../types";

const STORAGE_KEY = "project-manager:notification-preferences";
const defaults: NotificationPreferences = {
  mentions: true,
  assignments: true,
  dueDates: true,
  sprintActivity: false,
  emailDigest: "daily",
  quietHours: false,
};
const load = (): NotificationPreferences => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value
      ? {
          ...defaults,
          ...(JSON.parse(value) as Partial<NotificationPreferences>),
        }
      : defaults;
  } catch {
    return defaults;
  }
};
export const useNotificationPreferences = () => {
  const [preferences, setPreferences] = useState(load);
  const update = useCallback(
    <K extends keyof NotificationPreferences>(
      key: K,
      value: NotificationPreferences[K],
    ) => {
      setPreferences((current) => {
        const next = { ...current, [key]: value };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );
  return { preferences, update };
};
