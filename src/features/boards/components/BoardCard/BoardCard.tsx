import { CardContent, IconButton, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Board } from "@features/boards/types";
import { BottomBar, StyledCard, StyledCardHeader } from "./BoardCard.styles";

interface BoardCardProps {
  board: Board;
  onEdit: (board: Board) => void;
  onDelete: (board: Board) => void;
  onDetail: (board: Board) => void;
  width?: number;
  height?: number;
}

export const BoardCard = ({
  board,
  onEdit,
  onDelete,
  onDetail,
  width,
  height,
}: BoardCardProps) => (
  <StyledCard height={height} width={width}>
    <StyledCardHeader title={board.name} onClick={() => onDetail(board)} />
    <CardContent sx={{ flex: 1 }}>

    </CardContent>
    <BottomBar direction="row">
      <div>
        <Tooltip title="Edit">
          <IconButton
            size="small"
            color="primary"
            onClick={() => onEdit(board)}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(board)}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </div>
    </BottomBar>
  </StyledCard>
);
