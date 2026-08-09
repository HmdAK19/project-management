import { useMemo, useState } from "react";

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
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useProjectMembers } from "@features/members";
import {
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";

import { ActivityTimeline, ActivityToolbar } from "../components";
import { filterActivity, groupActivity } from "../domain";
import { useActivityLogs } from "../hooks";
import type { ActivityFilters } from "../types";
import { componentStyles } from "./ActivityLogsPage.styles";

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
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.retryHeader}>
        <Box>
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Typography variant="h4" fontWeight={850}>
              {t("title")}
            </Typography>
            <Chip size="small" variant="outlined" label={t("badge")} />
          </Stack>
          <Typography color="text.secondary" sx={componentStyles.badge}>
            {t("description")}
          </Typography>
        </Box>
      </Box>
      <Box sx={componentStyles.descriptionGrid}>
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
            sx={componentStyles.todayPanel}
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
      <Card variant="outlined" sx={componentStyles.activityLogsSection}>
        <ActivityToolbar
          filters={filters}
          members={members}
          onChange={setFilters}
        />
        <Box sx={componentStyles.activityLogsContent}>
          {logsQuery.isLoading ? (
            <Stack spacing={1}>
              {[1, 2, 3, 4, 5].map((item) => (
                <Skeleton key={item} variant="rounded" height={75} />
              ))}
            </Stack>
          ) : groups.length ? (
            <ActivityTimeline
              groups={groups}
              hasNextPage={logsQuery.hasNextPage}
              isFetchingNextPage={logsQuery.isFetchingNextPage}
              onLoadMore={() => void logsQuery.fetchNextPage()}
            />
          ) : (
            <>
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
              <InfiniteScrollTrigger
                hasNextPage={logsQuery.hasNextPage}
                isFetchingNextPage={logsQuery.isFetchingNextPage}
                onLoadMore={() => void logsQuery.fetchNextPage()}
                label={t("loadOlder")}
              />
            </>
          )}
        </Box>
      </Card>
    </Box>
  );
};
