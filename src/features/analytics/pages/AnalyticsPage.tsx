import { useMemo, useState } from "react";

import {
  Box,
  Chip,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  Typography,
} from "@mui/material";
import { Activity, Gauge, Target, TimerReset } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { MetricCard } from "@features/dashboard";
import { useSprints } from "@features/sprints";

import {
  AnalyticsCard,
  LineComparisonChart,
  StatusDonut,
  TeamCapacity,
} from "../components";
import { buildProjectAnalytics } from "../domain";
import { componentStyles } from "./AnalyticsPage.styles";

const AnalyticsPage = () => {
  const { projectId = "" } = useParams();
  const { t } = useTranslation(NAMESPACES.analytics);
  const { data: sprints = [], isLoading } = useSprints(projectId);
  const [sprintId, setSprintId] = useState("all");
  const selected = useMemo(
    () =>
      sprintId === "all"
        ? sprints
        : sprints.filter((sprint) => sprint.id === sprintId),
    [sprintId, sprints],
  );
  const analytics = useMemo(() => buildProjectAnalytics(selected), [selected]);

  if (isLoading)
    return (
      <Box sx={componentStyles.root}>
        <Skeleton height={90} />
        <Grid container spacing={2}>
          {[1, 2, 3, 4].map((item) => (
            <Grid key={item} size={{ xs: 12, md: 6 }}>
              <Skeleton variant="rounded" height={240} />
            </Grid>
          ))}
        </Grid>
      </Box>
    );

  const predictability = analytics.total
    ? Math.max(0, 100 - analytics.overdueRate)
    : 0;

  return (
    <Box component="main" sx={componentStyles.mainContainer}>
      <Box sx={componentStyles.titleContainer}>
        <Box>
          <Box sx={componentStyles.primaryTitleContainer}>
            <Activity size={21} color="#8B5CF6" />
            <Typography component="h1" variant="h5">
              {t("title")}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={componentStyles.title}
          >
            {t("intro")}
          </Typography>
        </Box>
        <FormControl size="small" sx={componentStyles.introControl}>
          <InputLabel id="analytics-scope">{t("filter")}</InputLabel>
          <Select
            labelId="analytics-scope"
            value={sprintId}
            label={t("filter")}
            onChange={(event) => setSprintId(event.target.value)}
          >
            <MenuItem value="all">{t("all")}</MenuItem>
            {sprints.map((sprint) => (
              <MenuItem key={sprint.id} value={sprint.id}>
                {sprint.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Grid container spacing={{ xs: 1.5, md: 2.5 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("completion")}
            value={`${analytics.completionRate}٪`}
            helper={t("plannedDone")}
            trend={6}
            icon={<Target size={21} />}
            tone="success"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("velocity")}
            value={String(analytics.velocity)}
            helper={t("perSprint")}
            trend={8}
            icon={<Gauge size={21} />}
            tone="primary"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("overdue")}
            value={`${analytics.overdueRate}٪`}
            helper={t("needsAttention")}
            trend={analytics.overdueRate ? -3 : 0}
            icon={<TimerReset size={21} />}
            tone="error"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("predictability")}
            value={`${predictability}٪`}
            helper={t("deliveryTrend")}
            icon={<Activity size={21} />}
            tone="warning"
          />
        </Grid>
      </Grid>
      <Grid container spacing={{ xs: 1.5, md: 2.5 }} alignItems="stretch">
        <Grid size={{ xs: 12, lg: 8 }}>
          <AnalyticsCard
            title={t("deliveryTrend")}
            subtitle={t("deliverySub")}
            action={<Chip size="small" label={t("all")} variant="outlined" />}
          >
            <LineComparisonChart
              data={analytics.velocityTrend.map((item) => ({
                label: item.label,
                primary: item.completed,
                secondary: item.planned,
              }))}
              primaryLabel={t("done")}
              secondaryLabel={t("planned")}
              empty={t("empty")}
            />
          </AnalyticsCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <AnalyticsCard
            title={t("distribution")}
            subtitle={t("distributionSub")}
          >
            <StatusDonut
              data={analytics.status}
              labels={{
                backlog: t("status.backlog"),
                todo: t("status.todo"),
                in_progress: t("status.in_progress"),
                review: t("status.review"),
                done: t("status.done"),
              }}
              totalLabel={t("total")}
            />
          </AnalyticsCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 7 }}>
          <AnalyticsCard title={t("burnup")} subtitle={t("burnupSub")}>
            <LineComparisonChart
              data={analytics.burnup.map((item) => ({
                label: item.label,
                primary: item.done,
                secondary: item.scope,
              }))}
              primaryLabel={t("done")}
              secondaryLabel={t("scope")}
              empty={t("noActive")}
            />
          </AnalyticsCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <AnalyticsCard title={t("capacity")} subtitle={t("capacitySub")}>
            <TeamCapacity
              data={analytics.assignees}
              empty={t("empty")}
              tasksLabel={t("tasks")}
            />
          </AnalyticsCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsPage;
