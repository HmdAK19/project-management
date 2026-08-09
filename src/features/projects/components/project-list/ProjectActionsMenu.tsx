import { Menu, MenuItem } from "@mui/material";
import { LogOut, Pencil, Trash2, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

type ProjectActionsMenuProps = {
  anchorPosition: { top: number; left: number } | null;
  canDelete: boolean;
  canLeave: boolean;
  canManage: boolean;
  onClose: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onManageTeam: () => void;
  onLeave: () => void;
};

export const ProjectActionsMenu = ({
  anchorPosition,
  canDelete,
  canLeave,
  canManage,
  onClose,
  onDelete,
  onEdit,
  onManageTeam,
  onLeave,
}: ProjectActionsMenuProps) => {
  const { t } = useTranslation(NAMESPACES.project);
  const itemSx = {
    gap: 1.25,
    minWidth: 168,
    "& > svg": { flexShrink: 0 },
  } as const;

  return (
    <Menu
      anchorReference="anchorPosition"
      anchorPosition={anchorPosition ?? undefined}
      open={Boolean(anchorPosition)}
      onClose={onClose}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
    >
      {canManage && (
        <MenuItem onClick={onEdit} sx={itemSx}>
          <Pencil size={16} />
          <span>{t("list.edit")}</span>
        </MenuItem>
      )}
      {canManage && (
        <MenuItem onClick={onManageTeam} sx={itemSx}>
          <Users size={16} />
          <span>{t("list.manageTeam")}</span>
        </MenuItem>
      )}
      {canDelete && (
        <MenuItem onClick={onDelete} sx={{ ...itemSx, color: "error.main" }}>
          <Trash2 size={16} />
          <span>{t("list.delete")}</span>
        </MenuItem>
      )}
      {canLeave && (
        <MenuItem onClick={onLeave} sx={{ ...itemSx, color: "error.main" }}>
          <LogOut size={16} />
          <span>{t("list.leave")}</span>
        </MenuItem>
      )}
    </Menu>
  );
};
