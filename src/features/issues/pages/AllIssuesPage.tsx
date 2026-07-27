import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { useParams } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  ListChecks,
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import {
  Box,
  Button,
  Card,
  Chip,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { EmptyView, ErrorView } from "@shared/components";
import { useBacklogTasks } from "@features/tasks/hooks";
import { useSprints } from "@features/sprints/hooks";
import {
  createIssueView,
  filterAndSortIssues,
  issueMetrics,
} from "@features/issues/domain/issueView";
import { IssueFiltersBar } from "@features/issues/components/IssueFiltersBar";
import { IssuesTable } from "@features/issues/components/IssuesTable";
import type { IssueFilters } from "@features/issues/types";
import { useProjectMembers } from "@features/members/hooks";
import { useProjectAuthorization } from "@features/members/hooks";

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
  const backlogQuery = useBacklogTasks(projectId, { loadAll: true });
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
    <Box sx={{ width: "100%", maxWidth: 1500, mx: "auto", pb: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 2.5,
        }}
      >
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
          <Typography color="text.secondary" sx={{ mt: 0.4 }}>
            {t("description")}
          </Typography>
        </Box>
        {canManageTasks && (
          <Button
            variant="contained"
            href={`/projects/${projectId}/backlog`}
            startIcon={<Plus size={18} />}
          >
            {t("create")}
          </Button>
        )}
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gap: 1.5,
          mb: 2,
        }}
      >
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
            sx={{ p: 1.5, borderRadius: 2.5 }}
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
      <Card
        variant="outlined"
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 10px 35px rgba(15, 23, 42, .04)",
        }}
      >
        <IssueFiltersBar
          filters={filters}
          members={members}
          onChange={setFilters}
        />
        {loading ? (
          <Stack spacing={1} sx={{ p: 2 }}>
            {Array.from({ length: 7 }, (_, index) => (
              <Skeleton key={index} variant="rounded" height={53} />
            ))}
          </Stack>
        ) : visibleIssues.length ? (
          <IssuesTable issues={visibleIssues} />
        ) : (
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
                  Clear all filters
                </Button>
              ) : canManageTasks ? (
                <Button
                  variant="contained"
                  href={`/projects/${projectId}/backlog`}
                >
                  {t("create")}
                </Button>
              ) : undefined
            }
          />
        )}
        {!loading && issues.length > 0 && (
          <Box sx={{ px: 2, py: 1.25, borderTop: 1, borderColor: "divider" }}>
            <Typography variant="caption" color="text.secondary">
              Showing {visibleIssues.length} of {issues.length} issues
            </Typography>
          </Box>
        )}
      </Card>
    </Box>
  );
};
