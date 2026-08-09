import { useEffect, useRef } from "react";

import { useTranslation } from "react-i18next";
import { useRegisterSW } from "virtual:pwa-register/react";

import { useToast } from "@shared/hooks";

const SERVICE_WORKER_UPDATE_INTERVAL_MS = 60 * 60 * 1000;
const OFFLINE_READY_NOTIFICATION_ID = "pwa-offline-ready";
const UPDATE_READY_NOTIFICATION_ID = "pwa-update-ready";

export const PwaUpdatePrompt = () => {
  const { t } = useTranslation();
  const { notify } = useToast();
  const updateIntervalRef = useRef<number | undefined>(undefined);
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_serviceWorkerUrl, registration) {
      if (!registration) return;

      window.clearInterval(updateIntervalRef.current);
      updateIntervalRef.current = window.setInterval(() => {
        if (navigator.onLine) void registration.update();
      }, SERVICE_WORKER_UPDATE_INTERVAL_MS);
    },
  });

  useEffect(() => () => window.clearInterval(updateIntervalRef.current), []);

  useEffect(() => {
    if (!offlineReady) return;

    notify({
      id: OFFLINE_READY_NOTIFICATION_ID,
      message: t("pwa.offlineReady"),
      type: "success",
      onDismiss: () => setOfflineReady(false),
    });
  }, [notify, offlineReady, setOfflineReady, t]);

  useEffect(() => {
    if (!needRefresh) return;

    notify({
      id: UPDATE_READY_NOTIFICATION_ID,
      message: t("pwa.updateReady"),
      type: "info",
      duration: null,
      action: {
        label: t("pwa.reload"),
        onClick: () => void updateServiceWorker(true),
      },
      onDismiss: () => setNeedRefresh(false),
    });
  }, [needRefresh, notify, setNeedRefresh, t, updateServiceWorker]);

  return null;
};
