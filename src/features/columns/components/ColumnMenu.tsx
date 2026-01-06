import { Menu, MenuItem } from "@mui/material";
import { useColumnActions } from "@features/columns/hooks";

type Props = {
  columnId: string;
  anchorEl: HTMLElement | null;
  onClose: () => void;
};

export const ColumnMenu = ({ columnId, anchorEl, onClose }: Props) => {
  const { deleteColumn } = useColumnActions();

  return (
    <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={onClose}>
      <MenuItem
        onClick={() => {
          deleteColumn(columnId);
          onClose();
        }}
        sx={{ color: "error.main" }}
      >
        Delete
      </MenuItem>
    </Menu>
  );
};
