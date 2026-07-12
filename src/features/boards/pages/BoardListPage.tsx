import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardActionArea,
  Grid,
  useTheme,
  alpha,
  IconButton,
  Tooltip,
  Chip,
} from "@mui/material";
import {
  Plus,
  Star,
  Kanban,
  GridNine,
  ListBullets,
} from "@phosphor-icons/react";
import { useBoards, useCreateBoard, useToggleFavorite } from "@features/boards/hooks/useBoard";
import type { Board, BoardType } from "@features/boards/types";

const BoardTypeIcon = ({ type }: { type: BoardType }) => {
  const iconProps = { size: 20, weight: "duotone" as const };

  switch (type) {
    case "kanban":
      return <Kanban {...iconProps} />;
    case "scrum":
      return <GridNine {...iconProps} />;
    case "backlog":
      return <ListBullets {...iconProps} />;
    default:
      return <Kanban {...iconProps} />;
  }
};

const BoardCard = ({
  board,
  onToggleFavorite,
  onClick,
}: {
  board: Board;
  onToggleFavorite: (id: string) => void;
  onClick: () => void;
}) => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "primary.main",
          transform: "translateY(-4px)",
          boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
        },
      }}
    >
      <CardActionArea onClick={onClick}>
        <CardContent sx={{ p: 3 }}>
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: board.backgroundColor || "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
              }}
            >
              <BoardTypeIcon type={board.type} />
            </Box>

            <Tooltip title={board.isFavorite ? "Remove from favorites" : "Add to favorites"}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(board.id);
                }}
                sx={{
                  color: board.isFavorite ? "warning.main" : "text.disabled",
                }}
              >
                <Star
                  size={18}
                  weight={board.isFavorite ? "fill" : "regular"}
                />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Title & Description */}
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            {board.title}
          </Typography>
          {board.description && (
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mb: 2,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {board.description}
            </Typography>
          )}

          {/* Meta */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mt: 2,
            }}
          >
            <Chip
              icon={<BoardTypeIcon type={board.type} />}
              label={board.type}
              size="small"
              sx={{
                textTransform: "capitalize",
                bgcolor: alpha(theme.palette.primary.main, 0.1),
              }}
            />
            <Typography variant="caption" sx={{ color: "text.disabled" }}>
              {board.columns.length} columns
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export const BoardListPage = () => {
  const theme = useTheme();
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const { data: boardsData, isLoading } = useBoards(projectId || "");
  const createBoard = useCreateBoard(projectId || "");
  const toggleFavorite = useToggleFavorite(projectId || "");

  const boards = boardsData?.boards || [];

  const handleCreateBoard = () => {
    // TODO: Open create board dialog
    createBoard.mutate({
      title: "New Board",
      type: "kanban",
      projectId: projectId || "",
    });
  };

  const handleBoardClick = (board: Board) => {
    navigate(`/projects/${projectId}/boards/${board.id}`);
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Typography>Loading boards...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: 4,
        bgcolor: "background.default",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
            Boards
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary" }}>
            Manage your project boards
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Plus size={20} />}
          onClick={handleCreateBoard}
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1.5,
          }}
        >
          Create Board
        </Button>
      </Box>

      {/* Board Grid */}
      {boards.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 10,
          }}
        >
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <Kanban size={60} color={theme.palette.primary.main} />
          </Box>
          <Typography variant="h6" sx={{ mb: 1 }}>
            No boards yet
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mb: 3, textAlign: "center" }}
          >
            Create your first board to start organizing your tasks
          </Typography>
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={handleCreateBoard}
          >
            Create Board
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {boards.map((board) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={board.id}>
              <BoardCard
                board={board}
                onToggleFavorite={(id) => toggleFavorite.mutate(id)}
                onClick={() => handleBoardClick(board)}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};
