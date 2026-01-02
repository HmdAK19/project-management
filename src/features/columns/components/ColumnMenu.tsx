import { Menu, MenuItem } from "@mui/material";

type Props = {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onDelete: () => void;
};

export const ColumnMenu = ({ anchorEl, onClose, onDelete }: Props) => {
  return (
    <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={onClose}>
      <MenuItem
        onClick={() => {
          onDelete();
          onClose();
        }}
        sx={{ color: "error.main" }}
      >
        Delete
      </MenuItem>
    </Menu>
  );
};
