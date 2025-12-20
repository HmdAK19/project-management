import { useState } from "react";
import { useToast } from "@shared/hooks/useToast";
import type { ApiError } from "@/shared/api/types";
import { useUpdateBoard } from "@features/boards/hooks";
import type { Board, BoardFormValues } from "@features/boards/types";

export const useUpdateBoardHandler = (projectId: string | undefined) => {
  const { showToast } = useToast();
  const { mutateAsync: updateBoardMutate, isPending } =
    useUpdateBoard(projectId);
  const [error, setError] = useState<Error | ApiError | unknown | null>(null);

  const updateBoard = async (
    board: Board | undefined,
    data: BoardFormValues
  ) => {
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

      await updateBoardMutate({
        boardId: board.id,
        data,
        options: {
          onSuccess: () =>
            showToast(`برد ${data.name} با موفقیت ویرایش گردید.`, "success"),
        },
      });
    } catch (error) {
      setError(error);
    }
  };

  return {
    updateBoard,
    isLoading: isPending,
    error,
  };
};
