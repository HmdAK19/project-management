import { Box, Menu, MenuItem } from "@mui/material";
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

  return (
    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={onClose}>
      <MenuItem onClick={onEdit}><Pencil size={16} /><Box sx={{ mr: 1 }}>{t("list.edit")}</Box></MenuItem>
      <MenuItem onClick={onManageTeam}><Users size={16} /><Box sx={{ mr: 1 }}>Manage team</Box></MenuItem>
      <MenuItem onClick={onDelete} sx={{ color: "error.main" }}><Trash2 size={16} /><Box sx={{ mr: 1 }}>{t("list.delete")}</Box></MenuItem>
    </Menu>
  );
};
