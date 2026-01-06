import { TextField, Typography } from "@mui/material";
import { useState } from "react";
import type { Task } from "@features/tasks/types";
import { useColumnActions } from "@/features/columns/hooks";

type Props = {
  task: Task;
};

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
    <Typography
      variant="body2"
      fontWeight={500}
      onClick={() => setEditing(true)}
      sx={{ cursor: "pointer" }}
    >
      {title}
    </Typography>
  );
};
