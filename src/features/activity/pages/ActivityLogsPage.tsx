import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Chip,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { Activity, CalendarClock, ListFilter, Users } from "lucide-react";
import {
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { useActivityLogs } from "@features/activity/hooks";
import {
  filterActivity,
  groupActivity,
} from "@features/activity/domain/activityView";
import {
  ActivityTimeline,
  ActivityToolbar,
} from "@features/activity/components";
import { useProjectMembers } from "@features/members/hooks";
import type { ActivityFilters } from "@features/activity/types";
const initialFilters: ActivityFilters = {
  query: "",
  category: "all",
  userId: "all",
};
export const ActivityLogsPage = () => {
  const { t } = useTranslation(NAMESPACES.activity);
  const { projectId = "" } = useParams<{ projectId: string }>();
  const logsQuery = useActivityLogs(projectId);
  const membersQuery = useProjectMembers(projectId);
  const [filters, setFilters] = useState(initialFilters);
  const logs = useMemo(
    () => logsQuery.data?.pages.flat() ?? [],
    [logsQuery.data],
  );
  const members = useMemo(
    () => membersQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [membersQuery.data],
  );
  const visible = useMemo(() => filterActivity(logs, filters), [logs, filters]);
  const groups = useMemo(() => groupActivity(visible), [visible]);
  const actors = new Set(logs.map((log) => log.userId)).size;
  const today = logs.filter(
    (log) =>
      new Date(log.timestamp).toDateString() === new Date().toDateString(),
  ).length;
  const hasFilters =
    filters.query || filters.category !== "all" || filters.userId !== "all";
  if (logsQuery.isError)
    return (
      <ErrorView
        error={logsQuery.error}
        title={t("loadError")}
        action={
          <Button onClick={() => logsQuery.refetch()}>{t("retry")}</Button>
        }
      />
    );
  return (
    <Box sx={{ width: "100%", maxWidth: 1180, mx: "auto", pb: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          mb: 2.5,
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <Box>
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Typography variant="h4" fontWeight={850}>
              {t("title")}
            </Typography>
            <Chip size="small" variant="outlined" label={t("badge")} />
          </Stack>
          <Typography color="text.secondary" sx={{ mt: 0.4 }}>
            {t("description")}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" },
          gap: 1.5,
          mb: 2,
        }}
      >
        {[
          {
            label: t("metrics.events"),
            value: logs.length,
            icon: <Activity />,
          },
          { label: t("metrics.contributors"), value: actors, icon: <Users /> },
          { label: t("metrics.today"), value: today, icon: <CalendarClock /> },
        ].map((metric) => (
          <Card
            key={metric.label}
            variant="outlined"
            sx={{ p: 1.5, borderRadius: 2.5 }}
          >
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              color="primary.main"
            >
              {metric.icon}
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
      <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
        <ActivityToolbar
          filters={filters}
          members={members}
          onChange={setFilters}
        />
        <Box sx={{ p: { xs: 1.5, md: 2.5 } }}>
          {logsQuery.isLoading ? (
            <Stack spacing={1}>
              {[1, 2, 3, 4, 5].map((item) => (
                <Skeleton key={item} variant="rounded" height={75} />
              ))}
            </Stack>
          ) : groups.length ? (
            <ActivityTimeline groups={groups} />
          ) : (
            <EmptyView
              size="lg"
              icon={<ListFilter />}
              title={hasFilters ? t("empty.filteredTitle") : t("empty.title")}
              description={
                hasFilters
                  ? t("empty.filteredDescription")
                  : t("empty.description")
              }
              action={
                hasFilters ? (
                  <Button onClick={() => setFilters(initialFilters)}>
                    {t("empty.clear")}
                  </Button>
                ) : undefined
              }
            />
          )}
          <InfiniteScrollTrigger
            hasNextPage={logsQuery.hasNextPage}
            isFetchingNextPage={logsQuery.isFetchingNextPage}
            onLoadMore={() => void logsQuery.fetchNextPage()}
            label={t("loadOlder")}
          />
        </Box>
      </Card>
    </Box>
  );
};
