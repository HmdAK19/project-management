import { useMutation } from "@tanstack/react-query";

import { bulkMoveTasksToSprint } from "@features/tasks/services";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
  useSprintTaskInvalidation,
} from "./sprintTaskMutationUtils";

type BulkMoveTasksToSprintVariables = {
  taskIds: string[];
  sprintId?: string;
};

export const useBulkMoveTasksToSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintTaskInvalidation(projectId);

  return useMutation({
    mutationFn: ({ taskIds, sprintId }: BulkMoveTasksToSprintVariables) =>
      bulkMoveTasksToSprint(projectId, taskIds, sprintId),
    onSuccess: async () => {
      await invalidate();
      showToast("Selected tasks were planned", "success");
    },
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(
          error,
          "Failed to plan selected tasks",
        ),
        "error",
      ),
  });
};
