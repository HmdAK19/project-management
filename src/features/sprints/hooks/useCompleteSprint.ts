import { useMutation } from "@tanstack/react-query";

import { completeSprintOptimistically } from "@features/sprints/domain";
import { completeSprint } from "@features/sprints/services";
import type { CompleteSprintPayload, Sprint } from "@features/sprints/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useSprintMutation } from "./sprintMutationUtils";

export const useCompleteSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintMutation(projectId);

  return useMutation({
    mutationFn: completeSprint,
    onMutate: (variables) =>
      optimisticUpdate<
        Sprint[],
        CompleteSprintPayload,
        CompleteSprintPayload
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (sprints, { sprintId, moveToSprintId }) =>
          sprints
            ? completeSprintOptimistically(
                sprints,
                sprintId,
                moveToSprintId,
              )
            : sprints,
      }),
    onError: onError("Failed to complete sprint"),
    onSuccess: onSuccess<void, CompleteSprintPayload>("Sprint completed"),
  });
};
