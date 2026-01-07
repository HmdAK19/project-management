import { useState, type MouseEvent } from "react";
import { Stack, TextField, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/DriveFileRenameOutline";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

import type { Task } from "@features/tasks/types";
import { useColumnActions } from "@/features/columns/hooks";
import { TASK_ACTION_BTN_CLASS } from "@features/tasks/constants";
import { TaskActionButton } from "@/features/tasks/styles";

type Props = {
  task: Task;
  onMenuClick: (e: MouseEvent<HTMLButtonElement>) => void;
};

export const TaskTitle = ({
  task: { id, columnId, title },
  onMenuClick,
}: Props) => {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(title);
  const { updateTask } = useColumnActions();

  const submit = () => {
    if (val.trim() && val !== title) updateTask(columnId, id, val);
    setEditing(false);
  };

  if (editing) {
    return (
      <TextField
        size="small"
        multiline
        slotProps={{
          htmlInput: {
            maxLength: 255,
          },
        }}
        autoFocus
        fullWidth
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onBlur={submit}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit();
          if (e.key === "Escape") {
            setVal(title);
            setEditing(false);
          }
        }}
      />
    );
  }

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="flex-start"
    >
      <Typography variant="body2">
        {`${title}  `}
        <TaskActionButton
          size="small"
          className={TASK_ACTION_BTN_CLASS}
          onClick={() => setEditing(true)}
        >
          <EditIcon fontSize="small" />
        </TaskActionButton>
      </Typography>
      <TaskActionButton
        size="small"
        className={TASK_ACTION_BTN_CLASS}
        onClick={onMenuClick}
      >
        <MoreHorizIcon fontSize="small" />
      </TaskActionButton>
    </Stack>
  );
};
