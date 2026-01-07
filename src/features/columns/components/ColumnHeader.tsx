import { useState } from "react";
import { Typography, TextField, Stack, Box, styled } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

import type { Column } from "@features/columns/types";
import { useColumnActions } from "@features/columns/hooks";
import { ColumnActionButton } from "@features/columns/styles";
import { COLUMN_ACTION_BTN_CLASS } from "@features/columns/constants";

type Props = {
  column: Column;
  onMenuClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
  cursor: "pointer",
  padding: theme.spacing(0.5, 1),
  borderRadius: theme.spacing(1),
  ":hover": {
    backgroundColor: theme.palette.action.disabledBackground,
  },
  transition: "0.5s all",
}));

const HeaderRow = styled(Stack)(({ theme }) => ({
  marginBottom: theme.spacing(1),
}));

export const ColumnHeader = ({ column: { id, name }, onMenuClick }: Props) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);
  const { updateColumn } = useColumnActions();

  const submit = () => {
    if (value.trim() && value !== name) updateColumn(id, value);
    setEditing(false);
  };

  if (editing)
    return (
      <TextField
        size="small"
        autoFocus
        fullWidth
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
        sx={{ mb: 1 }}
      />
    );

  return (
    <HeaderRow
      direction="row"
      alignItems="center"
      justifyContent="space-between"
    >
      <HeaderText onClick={() => setEditing(true)}>
        <Typography variant="subtitle2" fontWeight={600}>
          {name}
        </Typography>
      </HeaderText>

      <ColumnActionButton
        size="small"
        className={COLUMN_ACTION_BTN_CLASS}
        onClick={onMenuClick}
      >
        <MoreHorizIcon fontSize="small" />
      </ColumnActionButton>
    </HeaderRow>
  );
};
