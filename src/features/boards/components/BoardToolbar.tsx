import { useState } from "react";

import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Select,
  Tooltip,
  Typography,
} from "@mui/material";
import { EllipsisVertical, Pencil, Plus, Star, Trash2 } from "lucide-react";

import type { Board } from "@features/boards/types";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { componentStyles } from "./BoardToolbar.styles";

interface BoardToolbarProps {
  boards: Board[];
  board: Board;
  busy?: boolean;
  onSelect: (boardId: string) => void;
  onCreate?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleFavorite?: () => void;
}

export const BoardToolbar = ({
  boards,
  board,
  busy = false,
  onSelect,
  onCreate,
  onEdit,
  onDelete,
  onToggleFavorite,
}: BoardToolbarProps) => {
  const { t } = useTranslation(NAMESPACES.board);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const defaultDescriptionMatch = board.description?.match(
    /^Default board for (.+)$/,
  );

  const description = defaultDescriptionMatch
    ? t("toolbar.defaultBoardFor", { project: defaultDescriptionMatch[1] })
    : board.description || t("toolbar.noDescription");

  const closeMenu = () => setAnchorEl(null);

  const runAction = (action: () => void) => {
    closeMenu();
    action();
  };

  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.activeContainer}>
        <Select
          size="small"
          value={board.id}
          onChange={(event) => onSelect(event.target.value)}
          aria-label={t("toolbar.active")}
          sx={componentStyles.activeSelect}
        >
          {boards.map((option) => (
            <MenuItem key={option.id} value={option.id}>
              {option.title}
            </MenuItem>
          ))}
        </Select>
        <Box sx={componentStyles.primaryActiveContainer}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            {t("toolbar.active")}
          </Typography>
          <Typography variant="body2" noWrap>
            {description}
          </Typography>
        </Box>
      </Box>

      <Box sx={componentStyles.newContainer}>
        {onCreate && (
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={onCreate}
            disabled={busy}
            sx={componentStyles.newButton}
          >
            {t("toolbar.new")}
          </Button>
        )}
        {onToggleFavorite && (
          <Tooltip
            title={
              board.isFavorite ? t("toolbar.unfavorite") : t("toolbar.favorite")
            }
          >
            <IconButton
              onClick={onToggleFavorite}
              disabled={busy}
              color={board.isFavorite ? "warning" : "default"}
            >
              <Star
                size={20}
                fill={board.isFavorite ? "currentColor" : "none"}
              />
            </IconButton>
          </Tooltip>
        )}
        {onEdit && onDelete && (
          <IconButton
            onClick={(event) => setAnchorEl(event.currentTarget)}
            disabled={busy}
          >
            <EllipsisVertical size={20} />
          </IconButton>
        )}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
          {onEdit && (
            <MenuItem
              onClick={() => runAction(onEdit)}
              sx={componentStyles.editMenuItem}
            >
              <Pencil size={16} /> {t("toolbar.edit")}
            </MenuItem>
          )}
          {onDelete && (
            <MenuItem
              onClick={() => runAction(onDelete)}
              sx={componentStyles.destructiveMenuItem}
            >
              <Trash2 size={16} /> {t("toolbar.delete")}
            </MenuItem>
          )}
        </Menu>
      </Box>
    </Box>
  );
};
