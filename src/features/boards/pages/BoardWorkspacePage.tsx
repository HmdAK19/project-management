import { useMemo, useState } from "react";

import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useAuth } from "@features/auth";
import { useProjectAuthorization } from "@features/members";
import { useSprints } from "@features/sprints";
import { ErrorView } from "@shared/components";

import {
  BoardWorkspaceDialogs,
  BoardWorkspaceEmptyState,
  BoardWorkspaceSkeleton,
  BoardWorkspaceView,
} from "../components";
import { filterBoardBySprint, getBoardTaskCount } from "../domain";
import {
  useBoard,
  useBoardColumnController,
  useBoardDialogController,
  useBoardReordering,
  useBoardSelection,
  useBoardTaskController,
} from "../hooks";
import type { BoardSprintFilter } from "../types";

export const BoardWorkspacePage = () => {
  const { t } = useTranslation(NAMESPACES.board);
  const { user } = useAuth();
  const { projectId = "", boardId: routeBoardId } = useParams<{
    projectId: string;
    boardId: string;
  }>();
  const authorization = useProjectAuthorization(projectId);
  const { boards, boardsQuery, selectedBoardId, selectBoard, clearSelection } =
    useBoardSelection(projectId, routeBoardId);
  const boardQuery = useBoard(selectedBoardId ?? "");
  const sprintsQuery = useSprints(projectId);
  const [sprintFilter, setSprintFilter] = useState<BoardSprintFilter>("all");
  const board = boardQuery.data;
  const resolvedBoardId = selectedBoardId ?? "";

  const boardController = useBoardDialogController({
    projectId,
    board,
    boards,
    onSelect: selectBoard,
    onClearSelection: clearSelection,
  });
  const columnController = useBoardColumnController({
    projectId,
    boardId: resolvedBoardId,
  });
  const taskController = useBoardTaskController({
    projectId,
    boardId: resolvedBoardId,
    board,
  });
  const reordering = useBoardReordering({
    projectId,
    boardId: resolvedBoardId,
  });

  const activeSprintId = sprintsQuery.data?.find(
    (sprint) => sprint.status === "active",
  )?.id;
  const filteredBoard = useMemo(
    () =>
      board
        ? filterBoardBySprint(board, sprintFilter, activeSprintId)
        : undefined,
    [activeSprintId, board, sprintFilter],
  );
  const totalTaskCount = getBoardTaskCount(board);
  const visibleTaskCount = getBoardTaskCount(filteredBoard);
  const dialogs = (
    <BoardWorkspaceDialogs
      projectId={projectId}
      boardId={resolvedBoardId}
      reporterId={user?.id ?? ""}
      board={board}
      sprints={sprintsQuery.data ?? []}
      boardController={boardController}
      columnController={columnController}
      taskController={taskController}
    />
  );

  if (boardsQuery.isLoading || (selectedBoardId && boardQuery.isLoading)) {
    return <BoardWorkspaceSkeleton />;
  }

  const loadError = boardsQuery.error ?? boardQuery.error;
  if (loadError) {
    const retryLoad = () => {
      void boardsQuery.refetch();
      if (selectedBoardId) void boardQuery.refetch();
    };

    return (
      <ErrorView
        error={loadError}
        title={t("workspace.loadError")}
        action={<Button onClick={retryLoad}>{t("workspace.retry")}</Button>}
      />
    );
  }

  if (!selectedBoardId) {
    return (
      <>
        <BoardWorkspaceEmptyState
          canManage={authorization.can("board.manage")}
          onCreate={boardController.editor.openCreate}
        />
        {dialogs}
      </>
    );
  }

  if (!board) {
    return (
      <ErrorView
        title={t("workspace.loadError")}
        action={
          <Button onClick={() => void boardQuery.refetch()}>
            {t("workspace.retry")}
          </Button>
        }
      />
    );
  }

  return (
    <>
      <BoardWorkspaceView
        board={board}
        boards={boards}
        busy={boardController.busy}
        canManageBoard={authorization.can("board.manage")}
        canManageTasks={authorization.can("task.manage")}
        filteredBoard={filteredBoard ?? board}
        filter={sprintFilter}
        sprints={sprintsQuery.data ?? []}
        totalTaskCount={totalTaskCount}
        visibleTaskCount={visibleTaskCount}
        onAddColumn={columnController.editor.openCreate}
        onAddTask={taskController.openCreate}
        onCreateBoard={boardController.editor.openCreate}
        onDeleteBoard={boardController.deletion.request}
        onDeleteColumn={columnController.deletion.request}
        onDeleteTask={taskController.deletion.request}
        onEditBoard={boardController.editor.openEdit}
        onEditColumn={columnController.editor.openEdit}
        onEditTask={taskController.openEdit}
        onFilterChange={setSprintFilter}
        onMoveColumn={reordering.moveColumn}
        onMoveTask={reordering.moveTask}
        onSelectBoard={selectBoard}
        onToggleFavorite={boardController.toggleFavorite}
      />
      {dialogs}
    </>
  );
};
