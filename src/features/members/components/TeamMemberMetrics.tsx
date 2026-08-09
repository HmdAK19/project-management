import { Box, Card, Stack, Typography } from "@mui/material";
import { ShieldCheck, UserPlus, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./TeamMemberMetrics.styles";

interface Props {
  administrators: number;
  members: number;
  openAssignments: number;
}

export const TeamMemberMetrics = ({
  administrators,
  members,
  openAssignments,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.members);
  const metrics = [
    { label: t("metrics.members"), value: members, icon: <Users /> },
    {
      label: t("metrics.admins"),
      value: administrators,
      icon: <ShieldCheck />,
    },
    {
      label: t("metrics.assignments"),
      value: openAssignments,
      icon: <UserPlus />,
    },
  ];

  return (
    <Box sx={componentStyles.metricsGrid}>
      {metrics.map((metric) => (
        <Card key={metric.label} variant="outlined" sx={componentStyles.metric}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={componentStyles.metricIcon}>{metric.icon}</Box>
            <Box>
              <Typography variant="h6" lineHeight={1} fontWeight={850}>
                {metric.value}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {metric.label}
              </Typography>
            </Box>
          </Stack>
        </Card>
      ))}
    </Box>
  );
};
