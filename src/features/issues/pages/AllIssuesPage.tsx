import { useMemo, useState } from "react";

import { Box, Button, Card, Chip, Stack, Typography } from "@mui/material";
import {
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  ListChecks,
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useProjectMembers } from "@features/members";
import { useProjectAuthorization } from "@features/members";
import { useSprints } from "@features/sprints";
import { useBacklogTasks } from "@features/tasks";
import {
  ContentSkeleton,
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { ROUTES } from "@shared/constants";

import { IssueFiltersBar } from "../components";
import { IssuesTable } from "../components";
import { createIssueView, filterAndSortIssues, issueMetrics } from "../domain";
import type { IssueFilters } from "../types";
import { componentStyles } from "./AllIssuesPage.styles";

const initialFilters: IssueFilters = {
  query: "",
  status: "all",
  priority: "all",
  location: "all",
  sort: "updated",
  assigneeId: "all",
};

export const AllIssuesPage = () => {
  const { t } = useTranslation(NAMESPACES.issues);
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(projectId);
  const canManageTasks = authorization.can("task.manage");
  const backlogQuery = useBacklogTasks(projectId);
  const sprintsQuery = useSprints(projectId);
  const membersQuery = useProjectMembers(projectId, { loadAll: true });
  const [filters, setFilters] = useState(initialFilters);

  const backlog = useMemo(
    () => backlogQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [backlogQuery.data],
  );

  const members = useMemo(
    () => membersQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [membersQuery.data],
  );

  const issues = useMemo(
    () => createIssueView(backlog, sprintsQuery.data ?? []),
    [backlog, sprintsQuery.data],
  );

  const visibleIssues = useMemo(
    () => filterAndSortIssues(issues, filters),
    [issues, filters],
  );

  const metrics = useMemo(() => issueMetrics(issues), [issues]);
  const loading = backlogQuery.isLoading || sprintsQuery.isLoading;
  const error = backlogQuery.error ?? sprintsQuery.error;
  const hasFilters =
    filters.query !== "" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.location !== "all" ||
    filters.assigneeId !== "all";

  if (error)
    return (
      <ErrorView
        error={error}
        title={t("loadError")}
        action={
          <Button
            onClick={() => {
              void backlogQuery.refetch();
              void sprintsQuery.refetch();
            }}
          >
            {t("retry")}
          </Button>
        }
      />
    );

  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.titleContainer}>
        <Box>
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Typography variant="h4" fontWeight={850}>
              {t("title")}
            </Typography>
            <Chip
              size="small"
              label={t("total", { count: metrics.total })}
              variant="outlined"
            />
          </Stack>
          <Typography color="text.secondary" sx={componentStyles.description}>
            {t("description")}
          </Typography>
        </Box>
        {canManageTasks && (
          <Button
            variant="contained"
            component={Link}
            to={ROUTES.PROJECT_BACKLOG(projectId)}
            startIcon={<Plus size={18} />}
          >
            {t("create")}
          </Button>
        )}
      </Box>
      <Box sx={componentStyles.createContainer}>
        {[
          {
            label: t("metrics.all"),
            value: metrics.total,
            icon: <ListChecks size={19} />,
            color: "primary.main",
          },
          {
            label: t("metrics.active"),
            value: metrics.active,
            icon: <CircleDot size={19} />,
            color: "info.main",
          },
          {
            label: t("metrics.overdue"),
            value: metrics.overdue,
            icon: <AlertTriangle size={19} />,
            color: metrics.overdue ? "error.main" : "text.secondary",
          },
          {
            label: t("metrics.completed"),
            value: metrics.completed,
            icon: <CheckCircle2 size={19} />,
            color: "success.main",
          },
        ].map((metric) => (
          <Card
            key={metric.label}
            variant="outlined"
            sx={componentStyles.allIssuesPageSection}
          >
            <Stack direction="row" spacing={1.25} alignItems="center">
              <Box sx={{ color: metric.color, display: "flex" }}>
                {metric.icon}
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={850} lineHeight={1}>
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
      <Card variant="outlined" sx={componentStyles.resultsPanel}>
        <IssueFiltersBar
          filters={filters}
          members={members}
          onChange={setFilters}
        />
        {loading ? (
          <Box sx={componentStyles.filteredTitleGroup}>
            <ContentSkeleton count={7} height={53} />
          </Box>
        ) : visibleIssues.length ? (
          <IssuesTable
            issues={visibleIssues}
            hasNextPage={backlogQuery.hasNextPage}
            isFetchingNextPage={backlogQuery.isFetchingNextPage}
            onLoadMore={() => void backlogQuery.fetchNextPage()}
          />
        ) : (
          <>
            <EmptyView
              size="lg"
              icon={<SlidersHorizontal />}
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
                ) : canManageTasks ? (
                  <Button
                    variant="contained"
                    component={Link}
                    to={ROUTES.PROJECT_BACKLOG(projectId)}
                  >
                    {t("create")}
                  </Button>
                ) : undefined
              }
            />
            <InfiniteScrollTrigger
              hasNextPage={backlogQuery.hasNextPage}
              isFetchingNextPage={backlogQuery.isFetchingNextPage}
              onLoadMore={() => void backlogQuery.fetchNextPage()}
            />
          </>
        )}
        {!loading && issues.length > 0 && (
          <Box sx={componentStyles.sectionFooter}>
            <Typography variant="caption" color="text.secondary">
              {t("resultsSummary", {
                visible: visibleIssues.length,
                total: issues.length,
              })}
            </Typography>
          </Box>
        )}
      </Card>
    </Box>
  );
};
