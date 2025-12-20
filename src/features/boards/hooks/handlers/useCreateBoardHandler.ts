import { useState } from "react";
import { useToast } from "@shared/hooks/useToast";
import type { ApiError } from "@/shared/api/types";
import { useCreateBoard } from "@features/boards/hooks";
import type { BoardFormValues } from "@features/boards/types";

export const useCreateBoardHandler = (projectId: string | undefined) => {
  const { showToast } = useToast();
  const { mutateAsync: createBoardMutate, isPending } =
    useCreateBoard(projectId);
  const [error, setError] = useState<Error | ApiError | unknown | null>(null);

  const createBoard = async (data: BoardFormValues) => {
    try {
      if (!projectId) {
        const error = new Error(
          "پروژه مرتبط با این برد، به درستی انتخاب نشده است"
        );
        showToast(error.message, "error");

        setError(error);
        return;
      }

      await createBoardMutate({
        projectId,
        data,
        options: {
          onSuccess: () =>
            showToast(`برد ${data.name} با موفقیت ایجاد گردید.`, "success"),
        },
      });
    } catch (error) {
      setError(error);
    }
  };

  return {
    createBoard,
    isLoading: isPending,
    error,
  };
};
