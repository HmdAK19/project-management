import { useEffect, useState } from "react";
import { Box, Button, DialogActions, MenuItem, Stack, TextField } from "@mui/material";
import { BaseDialog } from "@shared/components";
import type { SprintTask, SprintTaskPayload, TaskPriority, TaskStatus } from "@features/tasks/types";
import { MemberSelect } from "@features/members/components";

interface Props { open: boolean; projectId: string; sprintId: string; reporterId: string; context?: "sprint" | "backlog"; task?: SprintTask | null; loading?: boolean; onClose: () => void; onSubmit: (payload: SprintTaskPayload) => void; }
export const SprintTaskDialog = ({ open, projectId, sprintId, reporterId, context = "sprint", task, loading, onClose, onSubmit }: Props) => {
  const [title, setTitle] = useState(""); const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium"); const [status, setStatus] = useState<TaskStatus>("todo"); const [dueDate, setDueDate] = useState(""); const [assigneeId, setAssigneeId] = useState<string | undefined>();
  useEffect(() => { setTitle(task?.title ?? ""); setDescription(task?.description ?? ""); setPriority(task?.priority ?? "medium"); setStatus(task?.status ?? "todo"); setDueDate(task?.dueDate?.slice(0, 10) ?? ""); setAssigneeId(task?.assigneeId); }, [open, task]);
  const submit = () => { if (title.trim() && reporterId) onSubmit({ projectId, sprintId, reporterId, title: title.trim(), description: description.trim(), priority, status, dueDate: dueDate || undefined, assigneeId }); };
  return <BaseDialog open={open} onClose={onClose} title={task ? "Edit task" : context === "backlog" ? "Create backlog task" : "Add task to sprint"} maxWidth="sm"><Stack spacing={2.25}>
    <TextField autoFocus required label="Task title" value={title} onChange={(event) => setTitle(event.target.value)} />
    <TextField multiline minRows={3} label="Description" value={description} onChange={(event) => setDescription(event.target.value)} />
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
      <TextField select label="Status" value={status} onChange={(event) => setStatus(event.target.value as TaskStatus)}><MenuItem value="backlog">Backlog</MenuItem><MenuItem value="todo">To do</MenuItem><MenuItem value="in_progress">In progress</MenuItem><MenuItem value="review">Review</MenuItem><MenuItem value="done">Done</MenuItem></TextField>
      <TextField select label="Priority" value={priority} onChange={(event) => setPriority(event.target.value as TaskPriority)}><MenuItem value="low">Low</MenuItem><MenuItem value="medium">Medium</MenuItem><MenuItem value="high">High</MenuItem><MenuItem value="urgent">Urgent</MenuItem></TextField>
    </Box>
    <TextField type="date" label="Due date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
    <MemberSelect projectId={projectId} value={assigneeId} onChange={setAssigneeId} />
    <DialogActions sx={{ px: 0, pb: 0 }}><Button variant="outlined" onClick={onClose}>Cancel</Button><Button variant="contained" loading={loading} disabled={!title.trim() || !reporterId || loading} onClick={submit}>{task ? "Save changes" : "Add task"}</Button></DialogActions>
  </Stack></BaseDialog>;
};
