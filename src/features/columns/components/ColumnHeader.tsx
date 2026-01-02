import { Typography, IconButton, TextField, Stack } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { useState } from "react";

type Props = {
  name: string;
  onUpdate: (name: string) => void;
  onMenuClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export const ColumnHeader = ({ name, onUpdate, onMenuClick }: Props) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);

  const submit = () => {
    if (value.trim() && value !== name) onUpdate(value);
    setEditing(false);
  };

  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      {editing ? (
        <TextField
          size="small"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={submit}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            if (e.key === "Escape") {
              setValue(name);
              setEditing(false);
            }
          }}
        />
      ) : (
        <Typography
          variant="subtitle2"
          fontWeight={600}
          onClick={() => setEditing(true)}
          sx={{ cursor: "pointer" }}
        >
          {name}
        </Typography>
      )}

      <IconButton size="small" onClick={onMenuClick}>
        <MoreHorizIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
};
