import { useMemo } from "react";
import {
  Box,
  Button,
  Grid,
  LinearProgress,
  Skeleton,
  Typography,
} from "@mui/material";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { useSprints } from "@features/sprints/hooks";
import { ROUTES } from "@shared/constants/routes";
import {
  buildDashboardMetrics,
  getRecentTasks,
} from "../domain/dashboardMetrics";
import { MetricCard } from "../components/MetricCard";
import { WorkloadChart } from "../components/WorkloadChart";
import { ProgressRing } from "../components/ProgressRing";
import { RecentWork } from "../components/RecentWork";

export const DashboardPage = () => {
  const { projectId = "" } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation(NAMESPACES.dashboard);
  const { data: sprints = [], isLoading } = useSprints(projectId);
  const metrics = useMemo(() => buildDashboardMetrics(sprints), [sprints]);
  const recent = useMemo(() => getRecentTasks(sprints), [sprints]);
  if (isLoading)
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Skeleton height={100} />
        <Grid container spacing={2}>
          {[1, 2, 3, 4].map((i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Skeleton variant="rounded" height={140} />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  return (
    <Box
      component="main"
      sx={{
        maxWidth: 1500,
        mx: "auto",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: { xs: 2, md: 3 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={{ display: "grid", gap: 0.75 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Sparkles size={20} color="#8B5CF6" />
            <Typography component="h1" variant="h5">
              {t("hello")}
            </Typography>
          </Box>
          <Typography
            color="text.secondary"
            variant="body2"
            sx={{ fontSize: 13 }}
          >
            {t("intro")}
          </Typography>
        </Box>
        <Button
          variant="contained"
          endIcon={<ArrowRight size={16} />}
          onClick={() => navigate(ROUTES.PROJECT_SPRINTS(projectId))}
        >
          {t("sprint")}
        </Button>
      </Box>
      <Grid container spacing={{ xs: 1.5, md: 2.5 }} alignItems="stretch">
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("total")}
            value={String(metrics.total)}
            helper={t("totalHelp")}
            trend={8}
            icon={<ListChecks size={21} />}
            tone="primary"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("completed")}
            value={String(metrics.completed)}
            helper={t("completeHelp")}
            trend={12}
            icon={<CheckCircle2 size={21} />}
            tone="success"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("active")}
            value={String(metrics.inProgress)}
            helper={t("activeHelp")}
            icon={<CircleDot size={21} />}
            tone="warning"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <MetricCard
            label={t("overdue")}
            value={String(metrics.overdue)}
            helper={t("overdueHelp")}
            trend={metrics.overdue ? -4 : 0}
            icon={<AlertTriangle size={21} />}
            tone="error"
          />
        </Grid>
      </Grid>
      <Grid container spacing={{ xs: 1.5, md: 2.5 }} alignItems="stretch">
        <Grid size={{ xs: 12, lg: 7 }}>
          <WorkloadChart
            data={metrics.byStatus}
            labels={{
              backlog: t("status.backlog"),
              todo: t("status.todo"),
              in_progress: t("status.in_progress"),
              review: t("status.review"),
              done: t("status.done"),
            }}
            title={t("flow")}
            subtitle={t("flowSub")}
          />
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <ProgressRing
            value={metrics.progress}
            priorities={metrics.byPriority}
            copy={{
              title: t("health"),
              subtitle: t("healthSub"),
              complete: t("complete"),
              priorities: {
                urgent: t("priorities.urgent"),
                high: t("priorities.high"),
                medium: t("priorities.medium"),
                low: t("priorities.low"),
              },
            }}
          />
        </Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mt: 0.25 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <RecentWork
            items={recent}
            title={t("recent")}
            empty={t("empty")}
            statusLabels={{
              backlog: t("status.backlog"),
              todo: t("status.todo"),
              in_progress: t("status.in_progress"),
              review: t("status.review"),
              done: t("status.done"),
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Box
            sx={{
              height: "100%",
              p: 2.5,
              borderRadius: 3.5,
              color: "white",
              background:
                "linear-gradient(135deg,#312E81 0%,#5B21B6 55%,#7C3AED 100%)",
              boxShadow: 4,
            }}
          >
            <Sparkles />
            <Typography variant="h6" sx={{ mt: 2 }}>
              {t("insight")}
            </Typography>
            <Typography
              variant="body2"
              sx={{ mt: 1, opacity: 0.82, fontSize: 13 }}
            >
              {t("insightText")}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={metrics.progress}
              sx={{
                mt: 3,
                height: 7,
                borderRadius: 9,
                bgcolor: "rgba(255,255,255,.18)",
                "& .MuiLinearProgress-bar": {
                  bgcolor: "white",
                  borderRadius: 9,
                },
              }}
            />
            <Typography
              variant="caption"
              sx={{ display: "block", mt: 1, opacity: 0.8 }}
            >
              {metrics.progress}٪ {t("complete")}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
