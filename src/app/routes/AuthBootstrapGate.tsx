import type { ReactNode } from "react";

import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useAuth } from "@features/auth";
import { ErrorView, Loader } from "@shared/components";

export const AuthBootstrapGate = ({ children }: { children: ReactNode }) => {
  const { t } = useTranslation();
  const { isRoutePending, sessionError, retrySession } = useAuth();

  if (isRoutePending) return <Loader />;

  if (sessionError) {
    return (
      <ErrorView
        error={sessionError}
        title={t("feedback.sessionCheckFailed")}
        icon={<CloudOffRoundedIcon aria-hidden />}
        layout="page"
        size="lg"
        action={
          <Button
            variant="contained"
            startIcon={<RefreshRoundedIcon aria-hidden />}
            onClick={() => void retrySession()}
          >
            {t("actions.retry")}
          </Button>
        }
      />
    );
  }

  return <>{children}</>;
};
