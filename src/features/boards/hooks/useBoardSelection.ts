import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@app/store";
import { ROUTES } from "@shared/constants/routes";
import { clearActiveBoard, setActiveBoard } from "@features/boards/store";
import { useBoards } from "./useBoard";

export const useBoardSelection = (
  projectId: string,
  routeBoardId?: string,
) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const persistedBoardId = useSelector(
    (state: RootState) => state.activeBoard.byProjectId[projectId],
  );
  const boardsQuery = useBoards(projectId);
  const boards = boardsQuery.data?.boards ?? [];
  const selectedBoardId = boards.some((board) => board.id === routeBoardId)
    ? routeBoardId
    : boards.some((board) => board.id === persistedBoardId)
      ? persistedBoardId
      : boards.find((board) => board.isFavorite)?.id ?? boards[0]?.id;

  const selectBoard = (boardId: string, replace = false) => {
    dispatch(setActiveBoard({ projectId, boardId }));
    navigate(ROUTES.BOARD_DETAIL(projectId, boardId), { replace });
  };

  const clearSelection = () => {
    dispatch(clearActiveBoard(projectId));
    navigate(ROUTES.PROJECT_BOARDS(projectId), { replace: true });
  };

  useEffect(() => {
    if (!projectId || boardsQuery.isLoading) return;
    if (!selectedBoardId) {
      dispatch(clearActiveBoard(projectId));
      return;
    }
    dispatch(setActiveBoard({ projectId, boardId: selectedBoardId }));
    if (routeBoardId !== selectedBoardId) {
      navigate(ROUTES.BOARD_DETAIL(projectId, selectedBoardId), {
        replace: true,
      });
    }
  }, [
    boardsQuery.isLoading,
    dispatch,
    navigate,
    projectId,
    routeBoardId,
    selectedBoardId,
  ]);

  return {
    boards,
    boardsQuery,
    selectedBoardId,
    selectBoard,
    clearSelection,
  };
};
