import { Menu, MenuItem } from "@mui/material";
import { Pencil, Trash2, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

type ProjectActionsMenuProps = {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onManageTeam: () => void;
};

export const ProjectActionsMenu = ({ anchorEl, onClose, onDelete, onEdit, onManageTeam }: ProjectActionsMenuProps) => {
  const { t } = useTranslation(NAMESPACES.project);
  const itemSx = {
    gap: 1.25,
    minWidth: 168,
    "& > svg": { flexShrink: 0 },
  } as const;

  return (
    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={onClose}>
      <MenuItem onClick={onEdit} sx={itemSx}>
        <Pencil size={16} />
        <span>{t("list.edit")}</span>
      </MenuItem>
      <MenuItem onClick={onManageTeam} sx={itemSx}>
        <Users size={16} />
        <span>Manage team</span>
      </MenuItem>
      <MenuItem onClick={onDelete} sx={{ ...itemSx, color: "error.main" }}>
        <Trash2 size={16} />
        <span>{t("list.delete")}</span>
      </MenuItem>
    </Menu>
  );
};
