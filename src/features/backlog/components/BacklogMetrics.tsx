import type { ReactNode } from "react";

import { Box, Card, Stack, Typography } from "@mui/material";
import { AlertTriangle, Archive, CalendarClock } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./BacklogMetrics.styles";

interface Props {
  dueSoon: number;
  total: number;
  urgent: number;
}

const Metric = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) => (
  <Card variant="outlined" sx={componentStyles.metric}>
    <Stack direction="row" spacing={1.5} alignItems="center">
      {icon}
      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h6" fontWeight={750}>
          {value}
        </Typography>
      </Box>
    </Stack>
  </Card>
);

export const BacklogMetrics = ({ dueSoon, total, urgent }: Props) => {
  const { t } = useTranslation(NAMESPACES.backlog);
  return (
    <Box sx={componentStyles.grid}>
      <Metric
        icon={<Archive color="var(--mui-palette-primary-main)" />}
        label={t("metrics.unscheduled")}
        value={total}
      />
      <Metric
        icon={<AlertTriangle color="var(--mui-palette-error-main)" />}
        label={t("metrics.urgent")}
        value={urgent}
      />
      <Metric
        icon={<CalendarClock color="var(--mui-palette-warning-main)" />}
        label={t("metrics.dueSoon")}
        value={dueSoon}
      />
    </Box>
  );
};
