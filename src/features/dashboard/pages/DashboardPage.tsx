import { useMemo } from "react";
import { Box, Button, Grid, LinearProgress, Skeleton, Typography } from "@mui/material";
import { AlertTriangle, ArrowRight, CheckCircle2, CircleDot, ListChecks, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useLanguage } from "@shared/hooks/useLanguage";
import { useSprints } from "@features/sprints/hooks";
import { ROUTES } from "@shared/constants/routes";
import { LoadingTransition } from "@shared/components";
import { buildDashboardMetrics, getRecentTasks } from "../domain/dashboardMetrics";
import { MetricCard } from "../components/MetricCard";
import { WorkloadChart } from "../components/WorkloadChart";
import { ProgressRing } from "../components/ProgressRing";
import { RecentWork } from "../components/RecentWork";

const copy = {
  fa: { hello: "نبض پروژه، در یک نگاه", intro: "روی مهم‌ترین کارها تمرکز کنید؛ وضعیت تیم و روند تحویل همین‌جا روشن است.", sprint: "رفتن به اسپرینت", total: "کل وظایف", completed: "تکمیل‌شده", active: "در جریان", overdue: "عقب‌افتاده", totalHelp: "در تمام اسپرینت‌ها", completeHelp: "نرخ تحویل فعلی", activeHelp: "در حال انجام یا بازبینی", overdueHelp: "نیازمند توجه فوری", flow: "جریان کار", flowSub: "توزیع وظایف در مراحل مختلف", health: "سلامت تحویل", healthSub: "پیشرفت کلی و ترکیب اولویت‌ها", complete: "تکمیل", recent: "کارهای قابل پیگیری", empty: "با ساخت اولین اسپرینت، گزارش‌ها اینجا نمایش داده می‌شوند.", insight: "پیشنهاد هوشمند", insightText: "ابتدا کارهای فوری و عقب‌افتاده را بررسی کنید تا جریان تحویل روان‌تر بماند.", status: { backlog: "بک‌لاگ", todo: "آماده", in_progress: "در حال انجام", review: "بازبینی", done: "انجام‌شده" }, priorities: { urgent: "فوری", high: "بالا", medium: "متوسط", low: "کم" } },
  en: { hello: "Your project pulse, at a glance", intro: "Focus on what matters—team progress and delivery health are clear in one place.", sprint: "Open sprints", total: "Total tasks", completed: "Completed", active: "In progress", overdue: "Overdue", totalHelp: "Across all sprints", completeHelp: "Current delivery rate", activeHelp: "In progress or review", overdueHelp: "Needs immediate attention", flow: "Work flow", flowSub: "Tasks distributed across stages", health: "Delivery health", healthSub: "Overall progress and priority mix", complete: "complete", recent: "Work to watch", empty: "Create your first sprint to see insights here.", insight: "Smart suggestion", insightText: "Review urgent and overdue work first to keep delivery flowing.", status: { backlog: "Backlog", todo: "To do", in_progress: "In progress", review: "Review", done: "Done" }, priorities: { urgent: "Urgent", high: "High", medium: "Medium", low: "Low" } },
} as const;

export const DashboardPage = () => {
  const { projectId = "" } = useParams(); const navigate = useNavigate(); const { lang } = useLanguage(); const t = copy[lang === "fa" ? "fa" : "en"];
  const { data: sprints = [], isLoading } = useSprints(projectId);
  const metrics = useMemo(() => buildDashboardMetrics(sprints), [sprints]); const recent = useMemo(() => getRecentTasks(sprints), [sprints]);
  return <LoadingTransition loading={isLoading} fallback={<Box sx={{ p: { xs: 2, md: 3 } }}><Skeleton height={100}/><Grid container spacing={2}>{[1,2,3,4].map((i)=><Grid key={i} size={{ xs: 12, sm: 6, lg: 3 }}><Skeleton variant="rounded" height={140}/></Grid>)}</Grid></Box>}>
  <Box component="main" sx={{ p: { xs: 2, md: 3 }, maxWidth: 1500, mx: "auto", width: "100%", display: "flex", flexDirection: "column", gap: { xs: 2, md: 3 } }}>
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between", gap: 2 }}><Box sx={{ display: "grid", gap: .75 }}><Box sx={{ display: "flex", alignItems: "center", gap: 1 }}><Sparkles size={20} color="#8B5CF6"/><Typography component="h1" variant="h5">{t.hello}</Typography></Box><Typography color="text.secondary" variant="body2" sx={{ fontSize: 13 }}>{t.intro}</Typography></Box><Button variant="contained" endIcon={<ArrowRight size={16}/>} onClick={() => navigate(ROUTES.PROJECT_SPRINTS(projectId))}>{t.sprint}</Button></Box>
    <Grid container spacing={{ xs: 1.5, md: 2.5 }} alignItems="stretch"><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.total} value={String(metrics.total)} helper={t.totalHelp} trend={8} icon={<ListChecks size={21}/>} tone="primary"/></Grid><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.completed} value={String(metrics.completed)} helper={t.completeHelp} trend={12} icon={<CheckCircle2 size={21}/>} tone="success"/></Grid><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.active} value={String(metrics.inProgress)} helper={t.activeHelp} icon={<CircleDot size={21}/>} tone="warning"/></Grid><Grid size={{ xs: 12, sm: 6, lg: 3 }}><MetricCard label={t.overdue} value={String(metrics.overdue)} helper={t.overdueHelp} trend={metrics.overdue ? -4 : 0} icon={<AlertTriangle size={21}/>} tone="error"/></Grid></Grid>
    <Grid container spacing={{ xs: 1.5, md: 2.5 }} alignItems="stretch"><Grid size={{ xs: 12, lg: 7 }}><WorkloadChart data={metrics.byStatus} labels={t.status} title={t.flow} subtitle={t.flowSub}/></Grid><Grid size={{ xs: 12, lg: 5 }}><ProgressRing value={metrics.progress} priorities={metrics.byPriority} copy={{ title: t.health, subtitle: t.healthSub, complete: t.complete, priorities: t.priorities }}/></Grid></Grid>
    <Grid container spacing={2} sx={{ mt: .25 }}><Grid size={{ xs: 12, lg: 8 }}><RecentWork items={recent} title={t.recent} empty={t.empty} statusLabels={t.status}/></Grid><Grid size={{ xs: 12, lg: 4 }}><Box sx={{ height: "100%", p: 2.5, borderRadius: 3.5, color: "white", background: "linear-gradient(135deg,#312E81 0%,#5B21B6 55%,#7C3AED 100%)", boxShadow: 4 }}><Sparkles/><Typography variant="h6" sx={{ mt: 2 }}>{t.insight}</Typography><Typography variant="body2" sx={{ mt: 1, opacity: .82, fontSize: 13 }}>{t.insightText}</Typography><LinearProgress variant="determinate" value={metrics.progress} sx={{ mt: 3, height: 7, borderRadius: 9, bgcolor: "rgba(255,255,255,.18)", "& .MuiLinearProgress-bar": { bgcolor: "white", borderRadius: 9 } }}/><Typography variant="caption" sx={{ display: "block", mt: 1, opacity: .8 }}>{metrics.progress}٪ {t.complete}</Typography></Box></Grid></Grid>
  </Box>
  </LoadingTransition>;
};
