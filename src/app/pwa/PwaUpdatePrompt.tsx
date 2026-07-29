import { useEffect, useRef } from "react";

import { Alert, Button, Snackbar } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useRegisterSW } from "virtual:pwa-register/react";

import { componentStyles } from "./PwaUpdatePrompt.styles";

const SERVICE_WORKER_UPDATE_INTERVAL_MS = 60 * 60 * 1000;

export const PwaUpdatePrompt = () => {
  const { t } = useTranslation();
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

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  const applyUpdate = () => {
    void updateServiceWorker(true);
  };

  return (
    <Snackbar
      open={offlineReady || needRefresh}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      role="status"
    >
      <Alert
        severity={needRefresh ? "info" : "success"}
        variant="filled"
        onClose={close}
        action={
          needRefresh ? (
            <Button color="inherit" size="small" onClick={applyUpdate}>
              {t("pwa.reload")}
            </Button>
          ) : undefined
        }
        sx={componentStyles.root}
      >
        {t(needRefresh ? "pwa.updateReady" : "pwa.offlineReady")}
      </Alert>
    </Snackbar>
  );
};
