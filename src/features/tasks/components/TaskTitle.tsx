import { useState } from "react";
import { IconButton, styled, TextField, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/DriveFileRenameOutline";

import type { Task } from "@features/tasks/types";
import { useColumnActions } from "@/features/columns/hooks";
import { ACTION_BTN_CLASS } from "@features/tasks/constants";

type Props = {
  task: Task;
};

const EditButton = styled(IconButton)(() => ({
  opacity: 0,
  pointerEvents: "none",
  transition: "opacity 0.4s ease",
}));

export const TaskTitle = ({ task: { id, columnId, title } }: Props) => {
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
    <Typography variant="body2">
      {`${title}  `}
      <EditButton
        size="small"
        className={ACTION_BTN_CLASS}
        onClick={() => setEditing(true)}
      >
        <EditIcon fontSize="small" />
      </EditButton>
    </Typography>
  );
};
