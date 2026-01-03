import { TextField, Stack, IconButton } from "@mui/material";
import { useState } from "react";
import { AddColumnButton } from "./AddColumnButton";
import { ColumnCardRoot } from "@features/columns/styles";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";

export const AddColumnInline = ({
  onCreate,
}: {
  onCreate: (name: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const handleCreateColumn = () => {
    if (!value.trim()) {
      setOpen(false);
      return;
    }

    onCreate(value);
    setValue("");
    setOpen(false);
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
