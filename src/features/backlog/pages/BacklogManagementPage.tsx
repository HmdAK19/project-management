import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Checkbox,
  Chip,
  MenuItem,
  Paper,
  Select,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import {
  AlertTriangle,
  Archive,
  CalendarClock,
  Layers3,
  Send,
} from "lucide-react";
import {
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import { BacklogTable, BacklogToolbar } from "@features/backlog/components";
import { filterBacklogTasks } from "@features/backlog/domain/filterBacklogTasks";
import type { BacklogFilters } from "@features/backlog/types";
import { SprintTaskDialog } from "@features/tasks/components";
import {
  useBacklogTasks,
  useBulkMoveTasksToSprint,
  useCreateSprintTask,
  useDeleteSprintTask,
  useUpdateSprintTask,
} from "@features/tasks/hooks";
import { useSprints } from "@features/sprints/hooks";
import { useAuth } from "@features/auth/hooks";
import type { SprintTask, SprintTaskPayload } from "@features/tasks/types";
import { useProjectAuthorization } from "@features/members/hooks";

const initialFilters: BacklogFilters = {
  search: "",
  priority: "all",
  status: "all",
};
export const BacklogManagementPage = () => {
  const { t } = useTranslation(NAMESPACES.backlog);
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(projectId);
  const canManageTasks = authorization.can("task.manage");
  const { user } = useAuth();
  const backlog = useBacklogTasks(projectId);
  const sprints = useSprints(projectId);
  const createTask = useCreateSprintTask(projectId);
  const updateTask = useUpdateSprintTask(projectId);
  const deleteTask = useDeleteSprintTask(projectId);
  const bulkMove = useBulkMoveTasksToSprint(projectId);
  const [filters, setFilters] = useState(initialFilters);
  const [selected, setSelected] = useState<string[]>([]);
  const [targetSprintId, setTargetSprintId] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<SprintTask | null>(null);
  const [deleting, setDeleting] = useState<SprintTask | null>(null);
  const tasks = useMemo(
    () => backlog.data?.pages.flatMap((page) => page.data) ?? [],
    [backlog.data],
  );
  const visibleTasks = useMemo(
    () => filterBacklogTasks(tasks, filters),
    [filters, tasks],
  );
  const availableSprints = (sprints.data ?? []).filter(
    (sprint) => sprint.status !== "completed",
  );
  const urgent = tasks.filter((task) => task.priority === "urgent").length;
  const dueSoon = tasks.filter(
    (task) =>
      task.dueDate &&
      Date.parse(task.dueDate) >= Date.now() &&
      Date.parse(task.dueDate) <= Date.now() + 7 * 86400000,
  ).length;
  const submit = (payload: SprintTaskPayload) =>
    editing
      ? updateTask.mutate(
          { ...payload, id: editing.id },
          { onSuccess: () => setDialogOpen(false) },
        )
      : createTask.mutate(payload, { onSuccess: () => setDialogOpen(false) });
  const planSelected = () =>
    bulkMove.mutate(
      { taskIds: selected, sprintId: targetSprintId },
      {
        onSuccess: () => {
          setSelected([]);
          setTargetSprintId("");
        },
      },
    );
  if (backlog.isError)
    return (
      <ErrorView
        error={backlog.error}
        title={t("loadError")}
        action={<Button onClick={() => backlog.refetch()}>{t("retry")}</Button>}
      />
    );
  return (
    <Box sx={{ width: "100%", maxWidth: 1320, mx: "auto", pb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={800}>
          {t("title")}
        </Typography>
        <Typography color="text.secondary">{t("description")}</Typography>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 2,
          mb: 3,
        }}
      >
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Archive color="var(--mui-palette-primary-main)" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t("metrics.unscheduled")}
              </Typography>
              <Typography variant="h6" fontWeight={750}>
                {tasks.length}
              </Typography>
            </Box>
          </Stack>
        </Card>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <AlertTriangle color="var(--mui-palette-error-main)" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t("metrics.urgent")}
              </Typography>
              <Typography variant="h6" fontWeight={750}>
                {urgent}
              </Typography>
            </Box>
          </Stack>
        </Card>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CalendarClock color="var(--mui-palette-warning-main)" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t("metrics.dueSoon")}
              </Typography>
              <Typography variant="h6" fontWeight={750}>
                {dueSoon}
              </Typography>
            </Box>
          </Stack>
        </Card>
      </Box>
      <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
        <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
          <BacklogToolbar
            filters={filters}
            onChange={setFilters}
            onCreate={
              canManageTasks
                ? () => {
                    setEditing(null);
                    setDialogOpen(true);
                  }
                : undefined
            }
          />
        </Box>
        {canManageTasks && selected.length > 0 && (
          <Box
            sx={{
              px: 2,
              py: 1.25,
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              flexWrap: "wrap",
              bgcolor: "action.selected",
              borderBottom: 1,
              borderColor: "divider",
            }}
          >
            <Checkbox checked onChange={() => setSelected([])} />
            <Chip
              label={t("selection.count", { count: selected.length })}
              color="primary"
            />
            <Select
              size="small"
              displayEmpty
              value={targetSprintId}
              onChange={(event) => setTargetSprintId(event.target.value)}
              sx={{ minWidth: 210 }}
            >
              <MenuItem value="" disabled>
                {t("selection.destination")}
              </MenuItem>
              {availableSprints.map((sprint) => (
                <MenuItem key={sprint.id} value={sprint.id}>
                  {sprint.name} · {sprint.status}
                </MenuItem>
              ))}
            </Select>
            <Button
              variant="contained"
              size="small"
              startIcon={<Send size={16} />}
              disabled={!targetSprintId || bulkMove.isPending}
              loading={bulkMove.isPending}
              onClick={planSelected}
            >
              {t("selection.plan")}
            </Button>
            <Button size="small" onClick={() => setSelected([])}>
              {t("selection.clear")}
            </Button>
          </Box>
        )}
        {backlog.isLoading ? (
          <Stack spacing={1} sx={{ p: 2 }}>
            {[1, 2, 3, 4].map((item) => (
              <Skeleton key={item} variant="rounded" height={58} />
            ))}
          </Stack>
        ) : visibleTasks.length ? (
          <BacklogTable
            tasks={visibleTasks}
            selected={selected}
            disabled={bulkMove.isPending}
            readOnly={!canManageTasks}
            onSelectionChange={setSelected}
            onEdit={(task) => {
              setEditing(task);
              setDialogOpen(true);
            }}
            onDelete={setDeleting}
          />
        ) : (
          <EmptyView
            size="lg"
            icon={<Layers3 />}
            title={tasks.length ? t("empty.filteredTitle") : t("empty.title")}
            description={
              tasks.length
                ? t("empty.filteredDescription")
                : t("empty.description")
            }
            action={
              !tasks.length && canManageTasks ? (
                <Button variant="contained" onClick={() => setDialogOpen(true)}>
                  {t("empty.create")}
                </Button>
              ) : undefined
            }
          />
        )}
        <InfiniteScrollTrigger
          hasNextPage={backlog.hasNextPage}
          isFetchingNextPage={backlog.isFetchingNextPage}
          onLoadMore={() => void backlog.fetchNextPage()}
          label={t("loadMore")}
        />
      </Paper>
      {canManageTasks && (
        <>
          <SprintTaskDialog
            open={dialogOpen}
            context="backlog"
            projectId={projectId}
            sprintId=""
            reporterId={user?.id ?? ""}
            task={editing}
            loading={createTask.isPending || updateTask.isPending}
            onClose={() => setDialogOpen(false)}
            onSubmit={submit}
          />
          <ConfirmDialog
            open={Boolean(deleting)}
            title={t("deleteDialog.title")}
            message={`Delete “${deleting?.title ?? ""}”? This cannot be undone.`}
            confirmText={t("deleteDialog.confirm")}
            cancelText={t("deleteDialog.cancel")}
            confirmColor="error"
            loading={deleteTask.isPending}
            onClose={() => setDeleting(null)}
            onConfirm={() =>
              deleting &&
              deleteTask.mutate(deleting.id, {
                onSuccess: () => setDeleting(null),
              })
            }
          />
        </>
      )}
    </Box>
  );
};
