import type { ReactNode } from "react";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { CalendarRange, CheckCircle2, CircleDot, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type { Sprint } from "@features/sprints/types";
import { componentStyles } from "./SprintManagementOverview.styles";

interface Props {
  activeSprint?: Sprint;
  canManage: boolean;
  futureCount: number;
  taskCount: number;
  onCreate: () => void;
}
const Metric = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) => (
  <Card variant="outlined" sx={componentStyles.metric}>
    <Stack direction="row" spacing={1.5} alignItems="center">
      {icon}
      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography fontWeight={700}>{value}</Typography>
      </Box>
    </Stack>
  </Card>
);
export const SprintManagementOverview = ({
  activeSprint,
  canManage,
  futureCount,
  taskCount,
  onCreate,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.sprints);
  return (
    <>
      <Box sx={componentStyles.header}>
        <Box>
          <Typography variant="h4" fontWeight={800}>
            {t("page.title")}
          </Typography>
          <Typography color="text.secondary">
            {t("page.description")}
          </Typography>
        </Box>
        {canManage && (
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={onCreate}
          >
            {t("page.plan")}
          </Button>
        )}
      </Box>
      <Box sx={componentStyles.metrics}>
        <Metric
          icon={<CircleDot color="var(--mui-palette-success-main)" />}
          label={t("page.activeSprint")}
          value={activeSprint?.name ?? t("page.none")}
        />
        <Metric
          icon={<CalendarRange color="var(--mui-palette-primary-main)" />}
          label={t("page.plannedNext")}
          value={t("page.plannedCount", { count: futureCount })}
        />
        <Metric
          icon={<CheckCircle2 color="var(--mui-palette-info-main)" />}
          label={t("page.committedWork")}
          value={t("page.taskCount", { count: taskCount })}
        />
      </Box>
    </>
  );
};
