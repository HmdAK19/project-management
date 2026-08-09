import { useMutation } from "@tanstack/react-query";

import { optimisticUpdate } from "@shared/api/react-query";

import { completeSprintOptimistically } from "../domain";
import { completeSprint } from "../services";
import type { CompleteSprintPayload, Sprint } from "../types";
import { sprintMessage, useSprintMutation } from "./sprintMutationUtils";

export const useCompleteSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintMutation(projectId);

  return useMutation({
    mutationFn: completeSprint,
    onMutate: (variables) =>
      optimisticUpdate<Sprint[], CompleteSprintPayload, CompleteSprintPayload>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (sprints, { sprintId, moveToSprintId }) =>
          sprints
            ? completeSprintOptimistically(sprints, sprintId, moveToSprintId)
            : sprints,
      }),
    onError: onError(sprintMessage("completeFailed")),
    onSuccess: onSuccess<void, CompleteSprintPayload>(
      sprintMessage("completed"),
    ),
  });
};
