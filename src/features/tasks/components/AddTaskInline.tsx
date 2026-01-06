import { useState, type KeyboardEvent } from "react";
import { TextField, Box, Typography, styled } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import { useColumnActions } from "@/features/columns/hooks";

type Props = {
  columnId: string;
};

export const Root = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: 5,
  color: "text.secondary",
  cursor: "pointer",
  padding: 8,
}));

export const AddTaskInline = ({ columnId }: Props) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const { createTask } = useColumnActions();

  const handleCreateTask = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      createTask(columnId, value);
      setValue("");
      setOpen(false);
    }
    if (e.key === "Escape") setOpen(false);
  };

  if (!open)
    return (
      <Root onClick={() => setOpen(true)}>
        <AddIcon fontSize="small" />
        <Typography variant="body2">Create</Typography>
      </Root>
    );

  return (
    <TextField
      size="small"
      autoFocus
      fullWidth
      placeholder="What needs to be done?"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={() => setOpen(false)}
      onKeyDown={handleCreateTask}
    />
  );
};
