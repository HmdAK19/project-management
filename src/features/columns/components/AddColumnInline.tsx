import { Paper, TextField, Button, Stack } from "@mui/material";
import { useState } from "react";
import { AddColumnButton } from "./AddColumnButton";

export const AddColumnInline = ({
  onCreate,
}: {
  onCreate: (name: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  if (!open) return <AddColumnButton onClick={() => setOpen(true)} />;

  return (
    <Paper sx={{ width: 280, p: 2 }}>
      <Stack spacing={1}>
        <TextField
          size="small"
          autoFocus
          placeholder="Column name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            variant="contained"
            onClick={() => {
              onCreate(value);
              setValue("");
              setOpen(false);
            }}
          >
            Add
          </Button>
          <Button size="small" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
};
