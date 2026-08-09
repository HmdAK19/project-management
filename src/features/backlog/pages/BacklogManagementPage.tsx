import { useMemo, useState } from "react";

import { Box, Button, Paper, Skeleton, Stack, Typography } from "@mui/material";
import { Layers3 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useAuth } from "@features/auth";
import { useProjectAuthorization } from "@features/members";
import { useSprints } from "@features/sprints";
import { SprintTaskDialog } from "@features/tasks";
import {
  useBacklogTasks,
  useBulkMoveTasksToSprint,
  useCreateSprintTask,
  useDeleteSprintTask,
  useUpdateSprintTask,
} from "@features/tasks";
import type { SprintTask, SprintTaskPayload } from "@features/tasks";
import {
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { ConfirmDialog } from "@shared/components";

import {
  BacklogMetrics,
  BacklogSelectionBar,
  BacklogTable,
  BacklogToolbar,
} from "../components";
import { filterBacklogTasks } from "../domain";
import type { BacklogFilters } from "../types";
import { componentStyles } from "./BacklogManagementPage.styles";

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
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.retrySection}>
        <Typography variant="h4" fontWeight={800}>
          {t("title")}
        </Typography>
        <Typography color="text.secondary">{t("description")}</Typography>
      </Box>
      <BacklogMetrics total={tasks.length} urgent={urgent} dueSoon={dueSoon} />
      <Paper variant="outlined" sx={componentStyles.backlogPanel}>
        <Box sx={componentStyles.sectionHeader}>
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
        {canManageTasks && (
          <BacklogSelectionBar
            selectedCount={selected.length}
            sprints={availableSprints}
            targetSprintId={targetSprintId}
            busy={bulkMove.isPending}
            onClear={() => setSelected([])}
            onPlan={planSelected}
            onTargetChange={setTargetSprintId}
          />
        )}
        {backlog.isLoading ? (
          <Stack spacing={1} sx={componentStyles.backlogContent}>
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
            hasNextPage={backlog.hasNextPage}
            isFetchingNextPage={backlog.isFetchingNextPage}
            onLoadMore={() => void backlog.fetchNextPage()}
            onSelectionChange={setSelected}
            onEdit={(task) => {
              setEditing(task);
              setDialogOpen(true);
            }}
            onDelete={setDeleting}
          />
        ) : (
          <>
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
                  <Button
                    variant="contained"
                    onClick={() => setDialogOpen(true)}
                  >
                    {t("empty.create")}
                  </Button>
                ) : undefined
              }
            />
            <InfiniteScrollTrigger
              hasNextPage={backlog.hasNextPage}
              isFetchingNextPage={backlog.isFetchingNextPage}
              onLoadMore={() => void backlog.fetchNextPage()}
              label={t("loadMore")}
            />
          </>
        )}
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
