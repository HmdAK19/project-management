import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Button, Card, Chip, Skeleton, Stack, Typography } from "@mui/material";
import { AlertTriangle, CalendarClock, CheckCircle2, CircleDot, Plus } from "lucide-react";
import { EmptyView, ErrorView } from "@shared/components";
import { useSprints } from "@features/sprints/hooks";
import { TimelineBoard } from "@features/timeline/components/TimelineBoard";
import { TimelineToolbar } from "@features/timeline/components/TimelineToolbar";
import { buildTimelineItems, filterTimelineItems, getTimelineRange, startOfDay } from "@features/timeline/domain/timeline";
import type { TimelineFilter, TimelineScale } from "@features/timeline/types";
import { useProjectMembers } from "@features/members/hooks";

export const TimelinePage = () => {
  const { projectId = "" } = useParams<{ projectId: string }>();
  const sprintsQuery = useSprints(projectId);
  const membersQuery = useProjectMembers(projectId, { loadAll: true });
  const [scale, setScale] = useState<TimelineScale>("day");
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const [query, setQuery] = useState("");
  const [scrollToken, setScrollToken] = useState(0);
  const [assigneeId, setAssigneeId] = useState("all");
  const items = useMemo(() => buildTimelineItems(sprintsQuery.data ?? []), [sprintsQuery.data]);
  const members = useMemo(
    () => membersQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [membersQuery.data],
  );
  const visibleItems = useMemo(() => filterTimelineItems(items, filter, query).filter((item) => assigneeId === "all" || (assigneeId === "unassigned" ? !item.assigneeId : item.assigneeId === assigneeId)), [items, filter, query, assigneeId]);
  const range = useMemo(() => getTimelineRange(items), [items]);
  const today = startOfDay(new Date());
  const overdue = items.filter((item) => item.end < today && item.status !== "done").length;
  const active = items.filter((item) => item.status === "in_progress" || item.status === "review").length;
  const completed = items.filter((item) => item.status === "done").length;

  if (sprintsQuery.isError) return <ErrorView error={sprintsQuery.error} title="Could not load the project timeline" action={<Button onClick={() => sprintsQuery.refetch()}>Try again</Button>} />;

  return (
    <Box sx={{ width: "100%", maxWidth: 1600, mx: "auto", pb: 3 }}>
      <Box sx={{ display: "flex", alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between", gap: 2, flexDirection: { xs: "column", sm: "row" }, mb: 2.5 }}>
        <Box><Stack direction="row" alignItems="center" spacing={1.25}><Typography variant="h4" fontWeight={850}>Project timeline</Typography><Chip size="small" color="primary" variant="outlined" label="Live plan" /></Stack><Typography color="text.secondary" sx={{ mt: .4 }}>See how work connects, spot risks early, and keep delivery on track.</Typography></Box>
        <Button variant="contained" startIcon={<Plus size={18} />} href={`/projects/${projectId}/sprints`}>Plan work</Button>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 1.5, mb: 2 }}>
        {[{ label: "Scheduled", value: items.length, icon: <CalendarClock size={19} />, color: "primary.main" }, { label: "In progress", value: active, icon: <CircleDot size={19} />, color: "info.main" }, { label: "Overdue", value: overdue, icon: <AlertTriangle size={19} />, color: overdue ? "error.main" : "text.secondary" }, { label: "Completed", value: completed, icon: <CheckCircle2 size={19} />, color: "success.main" }].map((metric) => <Card variant="outlined" key={metric.label} sx={{ p: 1.5, borderRadius: 2.5 }}><Stack direction="row" alignItems="center" spacing={1.25}><Box sx={{ color: metric.color, display: "flex" }}>{metric.icon}</Box><Box><Typography variant="h6" fontWeight={850} lineHeight={1}>{metric.value}</Typography><Typography variant="caption" color="text.secondary">{metric.label}</Typography></Box></Stack></Card>)}
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden", boxShadow: "0 10px 35px rgba(15, 23, 42, .04)" }}>
        <TimelineToolbar scale={scale} filter={filter} query={query} assigneeId={assigneeId} members={members} onAssigneeChange={setAssigneeId} onScaleChange={setScale} onFilterChange={setFilter} onQueryChange={setQuery} onToday={() => setScrollToken((value) => value + 1)} />
        {sprintsQuery.isLoading ? <Stack spacing={1} sx={{ p: 2 }}>{Array.from({ length: 6 }, (_, index) => <Skeleton key={index} variant="rounded" height={58} />)}</Stack> : visibleItems.length ? <TimelineBoard items={visibleItems} range={range} scale={scale} scrollToken={scrollToken} /> : <EmptyView size="lg" icon={<CalendarClock />} title={items.length ? "No tasks match this view" : "Your timeline is ready for a plan"} description={items.length ? "Try clearing the search or choosing another filter." : "Add dated tasks to a sprint and they will appear here automatically."} action={!items.length ? <Button variant="contained" href={`/projects/${projectId}/sprints`} startIcon={<Plus size={17} />}>Plan your first sprint</Button> : undefined} />}
      </Card>
    </Box>
  );
};
