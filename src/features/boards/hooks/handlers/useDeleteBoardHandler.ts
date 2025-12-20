import { useState } from "react";
import { useToast } from "@shared/hooks/useToast";
import type { ApiError } from "@/shared/api/types";
import { useDeleteBoard } from "@features/boards/hooks";
import type { Board } from "@features/boards/types";

export const useDeleteBoardHandler = (projectId: string | undefined) => {
  const { showToast } = useToast();
  const { mutateAsync: deleteBoardMutate, isPending } =
    useDeleteBoard(projectId);
  const [error, setError] = useState<Error | ApiError | unknown | null>(null);

  const deleteBoard = async (board: Board | undefined) => {
    try {
      if (!projectId) {
        const error = new Error(
          "پروژه مرتبط با این برد، به درستی انتخاب نشده است"
        );
        showToast(error.message, "error");

        setError(error);
        return;
      }

      if (!board) {
        const error = new Error("برد مورد نظر انتخاب نشده است");
        showToast(error.message, "error");

        setError(error);
        return;
      }

      await deleteBoardMutate({
        boardId: board.id,
        projectId,
        options: {
          onSuccess: () =>
            showToast(`برد ${board.name} با موفقیت حذف گردید.`, "success"),
        },
      });
    } catch (error) {
      setError(error);
    }
  };

  return {
    deleteBoard,
    isLoading: isPending,
    error,
  };
};
