import type { ReactNode } from "react";

import { Alert, Box, Button, Typography } from "@mui/material";
import { ExternalLink, ShieldCheck, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./AccessSettingsSection.styles";
import { SettingsSectionCard } from "./SettingsSectionCard";

interface AccessSettingsSectionProps {
  adminCount: number;
  memberCount: number;
  onOpenAccess: () => void;
}
const AccessMetric = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) => (
  <Box sx={componentStyles.metric}>
    {icon}
    <Typography variant="h5" sx={componentStyles.metricValue}>
      {value}
    </Typography>
    <Typography variant="caption" color="text.secondary">
      {label}
    </Typography>
  </Box>
);

export const AccessSettingsSection = ({
  adminCount,
  memberCount,
  onOpenAccess,
}: AccessSettingsSectionProps) => {
  const { t } = useTranslation(NAMESPACES.settings);
  return (
    <SettingsSectionCard title={t("accessTitle")} description={t("accessDesc")}>
      <Alert
        icon={<ShieldCheck size={19} />}
        severity="info"
        sx={componentStyles.roleHint}
      >
        {t("roleHint")}
      </Alert>
      <Box sx={componentStyles.metricsGrid}>
        <AccessMetric
          icon={<Users />}
          label={t("members")}
          value={memberCount}
        />
        <AccessMetric
          icon={<ShieldCheck />}
          label={t("admins")}
          value={adminCount}
        />
      </Box>
      <Button
        variant="outlined"
        endIcon={<ExternalLink size={16} />}
        onClick={onOpenAccess}
        sx={componentStyles.openAccessAction}
      >
        {t("openAccess")}
      </Button>
    </SettingsSectionCard>
  );
};
