import React from "react";

import type { BoxProps } from "@mui/material";
import { Box, Typography, IconButton, Menu, MenuItem } from "@mui/material";
import { EllipsisVertical, Pencil, Trash, Copy, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./ColumnHeader.styles";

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
      <Box sx={componentStyles.root}>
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
        <Typography variant="h6" sx={componentStyles.sectionTitle}>
          {title}
        </Typography>
        <Box sx={componentStyles.centeredContent}>{taskCount}</Box>
      </Box>

      <Box sx={componentStyles.alignedContentRow}>
        {onAddTask && (
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onAddTask();
            }}
            sx={componentStyles.iconAction}
          >
            <Plus size={18} />
          </IconButton>
        )}

        {hasMenuActions && (
          <IconButton
            size="small"
            onClick={handleClick}
            sx={componentStyles.primaryIconAction}
          >
            <EllipsisVertical size={18} strokeWidth={2.5} />
          </IconButton>
        )}

        {hasMenuActions && (
          <Menu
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
                sx={componentStyles.editMenuItem}
              >
                <Pencil size={16} /> {t("board.edit")}
              </MenuItem>
            )}
            {onCopyLink && (
              <MenuItem
                onClick={() => handleAction(onCopyLink)}
                sx={componentStyles.editMenuItem}
              >
                <Copy size={16} /> {t("board.copyLink")}
              </MenuItem>
            )}
            {onDelete && (
              <MenuItem
                onClick={() => handleAction(onDelete)}
                sx={componentStyles.destructiveMenuItem}
              >
                <Trash size={16} /> {t("board.delete")}
              </MenuItem>
            )}
          </Menu>
        )}
      </Box>
    </Box>
  );
};
