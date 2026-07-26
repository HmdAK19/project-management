import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { Inbox, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import { SprintTaskDialog } from "@features/tasks/components";
import {
  useBacklogTasks,
  useCreateSprintTask,
  useDeleteSprintTask,
  useMoveTaskToSprint,
  useUpdateSprintTask,
} from "@features/tasks/hooks";
import type { Sprint } from "@features/sprints/types";
import type { SprintTask, SprintTaskPayload } from "@features/tasks/types";
import { useAuth } from "@features/auth/hooks";

interface Props {
  projectId: string;
  sprint: Sprint;
  sprints: Sprint[];
  readOnly?: boolean;
}
const statusLabel: Record<SprintTask["status"], string> = {
  backlog: "Backlog",
  todo: "To do",
  in_progress: "In progress",
  review: "Review",
  done: "Done",
};
const priorityColor = {
  low: "default",
  medium: "info",
  high: "warning",
  urgent: "error",
} as const;

export const SprintTaskManager = ({
  projectId,
  sprint,
  sprints,
  readOnly = false,
}: Props) => {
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
  const submit = (payload: SprintTaskPayload) =>
    editing
      ? updateTask.mutate(
          { ...payload, id: editing.id },
          { onSuccess: () => setDialogOpen(false) },
        )
      : createTask.mutate(payload, { onSuccess: () => setDialogOpen(false) });
  const busy =
    createTask.isPending ||
    updateTask.isPending ||
    moveTask.isPending ||
    deleteTask.isPending;

  return (
    <Stack spacing={1.5}>
      <Box
        sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" }}
      >
        <TextField
          size="small"
          placeholder="Search sprint tasks"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ flex: "1 1 220px" }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={16} />
                </InputAdornment>
              ),
            },
          }}
        />
        {!readOnly && (
          <>
            <Select
              size="small"
              displayEmpty
              value={backlogTaskId}
              onChange={(event) => setBacklogTaskId(event.target.value)}
              sx={{ minWidth: 210 }}
              renderValue={(value) =>
                value
                  ? backlogTasks.find((task) => task.id === value)?.title
                  : "Choose from backlog"
              }
            >
              {backlogTasks.map((task) => (
                <MenuItem key={task.id} value={task.id}>
                  {task.key} · {task.title}
                </MenuItem>
              ))}
            </Select>
            <Button
              variant="outlined"
              startIcon={<Inbox size={16} />}
              disabled={!backlogTaskId || busy}
              onClick={() =>
                moveTask.mutate(
                  { taskId: backlogTaskId, sprintId: sprint.id },
                  { onSuccess: () => setBacklogTaskId("") },
                )
              }
            >
              Add selected
            </Button>
            <Button
              variant="contained"
              startIcon={<Plus size={16} />}
              onClick={() => {
                setEditing(null);
                setDialogOpen(true);
              }}
            >
              New task
            </Button>
          </>
        )}
      </Box>
      {tasks.length === 0 ? (
        <Box
          sx={{
            py: 3,
            textAlign: "center",
            border: 1,
            borderStyle: "dashed",
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <Typography fontWeight={600}>
            {sprint.tasks.length
              ? "No matching tasks"
              : "This sprint has no tasks yet"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create a task or bring one in from the backlog.
          </Typography>
        </Box>
      ) : (
        <Stack spacing={0.75}>
          {tasks.map((task) => (
            <Box
              key={task.id}
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr auto",
                  md: "minmax(0, 1fr) auto auto auto",
                },
                gap: 1,
                alignItems: "center",
                p: 1.25,
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "background.paper",
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="caption" color="text.secondary">
                  {task.key}
                </Typography>
                <Typography variant="body2" fontWeight={650} noWrap>
                  {task.title}
                </Typography>
              </Box>
              <Chip
                size="small"
                label={task.priority}
                color={priorityColor[task.priority]}
                sx={{
                  textTransform: "capitalize",
                  display: { xs: "none", md: "flex" },
                }}
              />
              <Chip
                size="small"
                variant="outlined"
                label={statusLabel[task.status]}
                sx={{ display: { xs: "none", md: "flex" } }}
              />
              {!readOnly && (
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Select
                    size="small"
                    value={sprint.id}
                    disabled={busy}
                    onChange={(event) =>
                      moveTask.mutate({
                        taskId: task.id,
                        sprintId: event.target.value || undefined,
                      })
                    }
                    sx={{ minWidth: 120, mr: 0.5 }}
                  >
                    <MenuItem value="">Backlog</MenuItem>
                    <MenuItem value={sprint.id}>{sprint.name}</MenuItem>
                    {destinations.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => {
                        setEditing(task);
                        setDialogOpen(true);
                      }}
                    >
                      <Pencil size={16} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleting(task)}
                    >
                      <Trash2 size={16} />
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
            </Box>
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
            onSubmit={submit}
          />
          <ConfirmDialog
            open={Boolean(deleting)}
            title="Delete task"
            message={`Delete “${deleting?.title ?? ""}”? This cannot be undone.`}
            confirmText="Delete task"
            cancelText="Cancel"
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
