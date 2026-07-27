import React from "react";

import type { BoxProps } from "@mui/material";
import { EllipsisVertical, Pencil, Trash, Copy, Plus } from "lucide-react";
import { Box, Typography, IconButton, Menu, MenuItem } from "@mui/material";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

interface ColumnHeaderProps extends BoxProps {
  title: string;
  taskCount: number;
  color?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  onAddTask?: () => void;
  onCopyLink?: () => void;
}

export const ColumnHeader = ({
  title,
  taskCount,
  color,
  onEdit,
  onDelete,
  onAddTask,
  onCopyLink,
  ...boxProps
}: ColumnHeaderProps) => {
  const { t } = useTranslation(NAMESPACES.column);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const hasMenuActions = Boolean(onEdit || onDelete || onCopyLink);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: () => void) => {
    handleClose();
    action();
  };

  return (
    <Box
      {...boxProps}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        ...boxProps.sx,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        {color && (
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              bgcolor: color,
            }}
          />
        )}
        <Typography
          variant="h6"
          sx={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "text.primary",
          }}
        >
          {title}
        </Typography>
        <Box
          sx={{
            bgcolor: "action.hover",
            px: 1,
            py: 0.25,
            borderRadius: 1,
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "text.secondary",
            minWidth: 24,
            textAlign: "center",
          }}
        >
          {taskCount}
        </Box>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        {onAddTask && (
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onAddTask();
            }}
            sx={{
              color: "text.secondary",
              "&:hover": { color: "primary.main", bgcolor: "action.hover" },
            }}
          >
            <Plus size={18} />
          </IconButton>
        )}

        {hasMenuActions && <IconButton
          size="small"
          onClick={handleClick}
          sx={{
            color: "text.secondary",
            "&:hover": { color: "text.primary", bgcolor: "action.hover" },
          }}
        >
          <EllipsisVertical size={18} strokeWidth={2.5} />
        </IconButton>}

        {hasMenuActions && <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          onClick={(e) => e.stopPropagation()}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          slotProps={{
            paper: {
              sx: {
                minWidth: 160,
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              },
            },
          }}
        >
          {onEdit && (
            <MenuItem
              onClick={() => handleAction(onEdit)}
              sx={{ gap: 1.5, fontSize: "0.875rem" }}
            >
              <Pencil size={16} /> {t("board.edit")}
            </MenuItem>
          )}
          {onCopyLink && (
            <MenuItem
              onClick={() => handleAction(onCopyLink)}
              sx={{ gap: 1.5, fontSize: "0.875rem" }}
            >
              <Copy size={16} /> {t("board.copyLink")}
            </MenuItem>
          )}
          {onDelete && (
            <MenuItem
              onClick={() => handleAction(onDelete)}
              sx={{ gap: 1.5, fontSize: "0.875rem", color: "error.main" }}
            >
              <Trash size={16} /> {t("board.delete")}
            </MenuItem>
          )}
        </Menu>}
      </Box>
    </Box>
  );
};
