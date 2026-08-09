import { useEffect } from "react";

import { useTranslation } from "react-i18next";

import { useToast } from "@shared/hooks";

const OFFLINE_NOTIFICATION_ID = "network-offline";
const ONLINE_NOTIFICATION_ID = "network-online";

export const NetworkStatusNotifications = () => {
  const { t } = useTranslation();
  const { dismiss, notify } = useToast();

  useEffect(() => {
    let wasOffline = !navigator.onLine;

    const showOfflineNotification = () => {
      wasOffline = true;
      dismiss(ONLINE_NOTIFICATION_ID);
      notify({
        id: OFFLINE_NOTIFICATION_ID,
        message: t("pwa.offline"),
        type: "warning",
        duration: null,
        dismissible: false,
      });
    };

    const showOnlineNotification = () => {
      dismiss(OFFLINE_NOTIFICATION_ID);
      if (wasOffline) {
        notify({
          id: ONLINE_NOTIFICATION_ID,
          message: t("pwa.backOnline"),
          type: "success",
        });
      }
      wasOffline = false;
    };

    if (wasOffline) showOfflineNotification();
    window.addEventListener("offline", showOfflineNotification);
    window.addEventListener("online", showOnlineNotification);

    return () => {
      window.removeEventListener("offline", showOfflineNotification);
      window.removeEventListener("online", showOnlineNotification);
    };
  }, [dismiss, notify, t]);

  return null;
};
