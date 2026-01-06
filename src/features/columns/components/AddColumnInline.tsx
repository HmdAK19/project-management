import { useState, type KeyboardEvent } from "react";
import { TextField, Stack, IconButton } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";

import { AddColumnButton } from "./AddColumnButton";
import { ColumnCardRoot } from "@features/columns/styles";
import { useColumnActions } from "@features/columns/hooks";

export const AddColumnInline = () => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const { createColumn } = useColumnActions();

  const handleCreateColumn = () => {
    if (!value.trim()) {
      setOpen(false);
      return;
    }

    createColumn(value);
    setValue("");
    setOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCreateColumn();
    }
    if (e.key === "Escape") setOpen(false);
  };

  if (!open) return <AddColumnButton onClick={() => setOpen(true)} />;

  return (
    <ColumnCardRoot alignTop>
      <Stack spacing={1}>
        <TextField
          size="small"
          autoFocus
          placeholder="Column name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Stack direction="row">
          <IconButton color="primary" onClick={handleCreateColumn}>
            <DoneIcon />
          </IconButton>
          <IconButton onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </Stack>
    </ColumnCardRoot>
  );
};
