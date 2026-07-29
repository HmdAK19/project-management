import { useMemo, useState } from "react";

import { Box, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { useAuth } from "@features/auth";
import type { Sprint } from "@features/sprints/types";
import { SprintTaskDialog } from "@features/tasks";
import {
  useBacklogTasks,
  useCreateSprintTask,
  useDeleteSprintTask,
  useMoveTaskToSprint,
  useUpdateSprintTask,
} from "@features/tasks";
import type { SprintTask, SprintTaskPayload } from "@features/tasks";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import { SprintTaskRow } from "./SprintTaskRow";
import { SprintTaskToolbar } from "./SprintTaskToolbar";
import { componentStyles } from "./SprintTaskManager.styles";

interface Props {
  projectId: string;
  sprint: Sprint;
  sprints: Sprint[];
  readOnly?: boolean;
}

export const SprintTaskManager = ({
  projectId,
  sprint,
  sprints,
  readOnly = false,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.sprints);
  const { user } = useAuth();
  const backlog = useBacklogTasks(projectId, { loadAll: true });
  const createTask = useCreateSprintTask(projectId);
  const updateTask = useUpdateSprintTask(projectId);
  const moveTask = useMoveTaskToSprint(projectId);
  const deleteTask = useDeleteSprintTask(projectId);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<SprintTask | null>(null);
  const [deleting, setDeleting] = useState<SprintTask | null>(null);
  const [backlogTaskId, setBacklogTaskId] = useState("");

  const tasks = useMemo(
    () =>
      sprint.tasks.filter((task) =>
        `${task.key} ${task.title}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search, sprint.tasks],
  );

  const backlogTasks = useMemo(
    () => backlog.data?.pages.flatMap((page) => page.data) ?? [],
    [backlog.data],
  );

  const destinations = sprints.filter(
    (item) => item.id !== sprint.id && item.status !== "completed",
  );

  const busy =
    createTask.isPending ||
    updateTask.isPending ||
    moveTask.isPending ||
    deleteTask.isPending;

  const openCreateDialog = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const submitTask = (payload: SprintTaskPayload) => {
    const options = { onSuccess: () => setDialogOpen(false) };
    if (editing) {
      updateTask.mutate({ ...payload, id: editing.id }, options);
      return;
    }
    createTask.mutate(payload, options);
  };

  return (
    <Stack spacing={1.5}>
      <SprintTaskToolbar
        backlogTaskId={backlogTaskId}
        backlogTasks={backlogTasks}
        busy={busy}
        readOnly={readOnly}
        search={search}
        onAddBacklogTask={() =>
          moveTask.mutate(
            { taskId: backlogTaskId, sprintId: sprint.id },
            { onSuccess: () => setBacklogTaskId("") },
          )
        }
        onBacklogTaskChange={setBacklogTaskId}
        onCreate={openCreateDialog}
        onSearchChange={setSearch}
      />

      {tasks.length === 0 ? (
        <Box sx={componentStyles.noMatchesContainer}>
          <Typography fontWeight={600}>
            {sprint.tasks.length ? t("manager.noMatches") : t("manager.empty")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("manager.emptyDescription")}
          </Typography>
        </Box>
      ) : (
        <Stack spacing={0.75}>
          {tasks.map((task) => (
            <SprintTaskRow
              key={task.id}
              busy={busy}
              destinations={destinations}
              readOnly={readOnly}
              sprint={sprint}
              task={task}
              onDelete={() => setDeleting(task)}
              onEdit={() => {
                setEditing(task);
                setDialogOpen(true);
              }}
              onMove={(sprintId) =>
                moveTask.mutate({ taskId: task.id, sprintId })
              }
            />
          ))}
        </Stack>
      )}

      {!readOnly && (
        <>
          <SprintTaskDialog
            open={dialogOpen}
            projectId={projectId}
            sprintId={sprint.id}
            reporterId={user?.id ?? ""}
            task={editing}
            loading={createTask.isPending || updateTask.isPending}
            onClose={() => setDialogOpen(false)}
            onSubmit={submitTask}
          />
          <ConfirmDialog
            open={Boolean(deleting)}
            title={t("manager.deleteTitle")}
            message={t("manager.deleteMessage", {
              title: deleting?.title ?? "",
            })}
            confirmText={t("manager.deleteConfirm")}
            cancelText={t("manager.cancel")}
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
    </Stack>
  );
};
