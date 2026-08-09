import { useMutation } from "@tanstack/react-query";

import { optimisticUpdate } from "@shared/api/react-query";

import { deleteSprint } from "../services";
import type { Sprint } from "../types";
import { sprintMessage, useSprintMutation } from "./sprintMutationUtils";

export const useDeleteSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintMutation(projectId);

  return useMutation({
    mutationFn: deleteSprint,
    onMutate: (variables) =>
      optimisticUpdate<Sprint[], string, string>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (id) => id,
        updateCache: (sprints, deletedSprintId) =>
          sprints?.filter(({ id }) => id !== deletedSprintId),
      }),
    onError: onError(sprintMessage("deleteFailed")),
    onSuccess: onSuccess<void, string>(sprintMessage("deleted")),
  });
};
