import { useMemo, useState } from "react";
import { Box, Chip, FormControl, Grid, InputLabel, MenuItem, Select, Skeleton, Typography } from "@mui/material";
import { Activity, Gauge, Target, TimerReset } from "lucide-react";
import { useParams } from "react-router-dom";
import { useLanguage } from "@shared/hooks/useLanguage";
import { useSprints } from "@features/sprints/hooks";
import { LoadingTransition } from "@shared/components";
import { MetricCard } from "@features/dashboard/components/MetricCard";
import { buildProjectAnalytics } from "../domain/projectAnalytics";
import { AnalyticsCard } from "../components/AnalyticsCard";
import { LineComparisonChart } from "../components/LineComparisonChart";
import { StatusDonut } from "../components/StatusDonut";
import { TeamCapacity } from "../components/TeamCapacity";

const copy = {
  fa: { title: "مرکز تحلیل پروژه", intro: "روندها، ظرفیت تیم و ریسک‌های تحویل را به تصمیم‌های روشن تبدیل کنید.", all: "همه اسپرینت‌ها", filter: "محدوده تحلیل", completion: "نرخ تکمیل", velocity: "میانگین Velocity", overdue: "نرخ تأخیر", predictability: "قابلیت پیش‌بینی", tasks: "وظیفه", perSprint: "در هر اسپرینت", needsAttention: "نیازمند توجه", plannedDone: "انجام‌شده نسبت به برنامه", deliveryTrend: "روند تحویل", deliverySub: "مقایسه تعهد و خروجی اسپرینت‌ها", planned: "برنامه", done: "انجام‌شده", burnup: "Burnup اسپرینت فعال", burnupSub: "رشد دامنه و تکمیل کار", scope: "دامنه", noActive: "برای نمایش Burnup یک اسپرینت فعال نیاز است.", distribution: "توزیع وضعیت", distributionSub: "ترکیب کل جریان کار", total: "کل وظایف", capacity: "ظرفیت تیم", capacitySub: "بار نسبی وظایف بین اعضا", empty: "داده کافی برای تحلیل وجود ندارد.", status: { backlog: "بک‌لاگ", todo: "آماده", in_progress: "در حال انجام", review: "بازبینی", done: "انجام‌شده" } },
  en: { title: "Project analytics hub", intro: "Turn delivery trends, team capacity and risks into clear decisions.", all: "All sprints", filter: "Analysis scope", completion: "Completion rate", velocity: "Average velocity", overdue: "Overdue rate", predictability: "Predictability", tasks: "tasks", perSprint: "per sprint", needsAttention: "Needs attention", plannedDone: "Done vs planned", deliveryTrend: "Delivery trend", deliverySub: "Sprint commitment compared with output", planned: "Planned", done: "Completed", burnup: "Active sprint burnup", burnupSub: "Scope growth and completed work", scope: "Scope", noActive: "An active sprint is required to show burnup.", distribution: "Status distribution", distributionSub: "Composition of the entire workflow", total: "Total tasks", capacity: "Team capacity", capacitySub: "Relative task load across members", empty: "Not enough data to analyze yet.", status: { backlog: "Backlog", todo: "To do", in_progress: "In progress", review: "Review", done: "Done" } },
} as const;

export const AnalyticsPage = () => {
  const { projectId = "" } = useParams(); const { lang } = useLanguage(); const t = copy[lang === "fa" ? "fa" : "en"];
  const { data: sprints = [], isLoading } = useSprints(projectId); const [sprintId, setSprintId] = useState("all");
  const selected = useMemo(() => sprintId === "all" ? sprints : sprints.filter((sprint) => sprint.id === sprintId), [sprintId, sprints]);
  const analytics = useMemo(() => buildProjectAnalytics(selected), [selected]);
  const predictability = analytics.total ? Math.max(0, 100 - analytics.overdueRate) : 0;
  return <LoadingTransition loading={isLoading} fallback={<Box sx={{ p: 3 }}><Skeleton height={90}/><Grid container spacing={2}>{[1,2,3,4].map((item) => <Grid key={item} size={{ xs: 12, md: 6 }}><Skeleton variant="rounded" height={240}/></Grid>)}</Grid></Box>}>
  <Box component="main" sx={{ p: { xs: 2, md: 3 }, maxWidth: 1500, mx: "auto", width: "100%", display: "flex", flexDirection: "column", gap: { xs: 2, md: 3 } }}>
    <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" }, gap: 2 }}>
      <Box><Box sx={{ display: "flex", alignItems: "center", gap: 1 }}><Activity size={21} color="#8B5CF6"/><Typography component="h1" variant="h5">{t.title}</Typography></Box><Typography variant="body2" color="text.secondary" sx={{ mt: .75, fontSize: 13 }}>{t.intro}</Typography></Box>
      <FormControl size="small" sx={{ minWidth: 190 }}><InputLabel id="analytics-scope">{t.filter}</InputLabel><Select labelId="analytics-scope" value={sprintId} label={t.filter} onChange={(event) => setSprintId(event.target.value)}><MenuItem value="all">{t.all}</MenuItem>{sprints.map((sprint) => <MenuItem key={sprint.id} value={sprint.id}>{sprint.name}</MenuItem>)}</Select></FormControl>
    </Box>
    <Grid container spacing={{ xs: 1.5, md: 2.5 }}><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.completion} value={`${analytics.completionRate}٪`} helper={t.plannedDone} trend={6} icon={<Target size={21}/>} tone="success"/></Grid><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.velocity} value={String(analytics.velocity)} helper={t.perSprint} trend={8} icon={<Gauge size={21}/>} tone="primary"/></Grid><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.overdue} value={`${analytics.overdueRate}٪`} helper={t.needsAttention} trend={analytics.overdueRate ? -3 : 0} icon={<TimerReset size={21}/>} tone="error"/></Grid><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.predictability} value={`${predictability}٪`} helper={t.deliveryTrend} icon={<Activity size={21}/>} tone="warning"/></Grid></Grid>
    <Grid container spacing={{ xs: 1.5, md: 2.5 }} alignItems="stretch">
      <Grid size={{ xs: 12, lg: 8 }}><AnalyticsCard title={t.deliveryTrend} subtitle={t.deliverySub} action={<Chip size="small" label={t.all} variant="outlined"/>}><LineComparisonChart data={analytics.velocityTrend.map((item) => ({ label: item.label, primary: item.completed, secondary: item.planned }))} primaryLabel={t.done} secondaryLabel={t.planned} empty={t.empty}/></AnalyticsCard></Grid>
      <Grid size={{ xs: 12, lg: 4 }}><AnalyticsCard title={t.distribution} subtitle={t.distributionSub}><StatusDonut data={analytics.status} labels={t.status} totalLabel={t.total}/></AnalyticsCard></Grid>
      <Grid size={{ xs: 12, lg: 7 }}><AnalyticsCard title={t.burnup} subtitle={t.burnupSub}><LineComparisonChart data={analytics.burnup.map((item) => ({ label: item.label, primary: item.done, secondary: item.scope }))} primaryLabel={t.done} secondaryLabel={t.scope} empty={t.noActive}/></AnalyticsCard></Grid>
      <Grid size={{ xs: 12, lg: 5 }}><AnalyticsCard title={t.capacity} subtitle={t.capacitySub}><TeamCapacity data={analytics.assignees} empty={t.empty} tasksLabel={t.tasks}/></AnalyticsCard></Grid>
    </Grid>
  </Box>
  </LoadingTransition>;
};
