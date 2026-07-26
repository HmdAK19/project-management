import { useMutation } from "@tanstack/react-query";

import { deleteSprint } from "@features/sprints/services";
import type { Sprint } from "@features/sprints/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useSprintMutation } from "./sprintMutationUtils";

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
    onError: onError("Failed to delete sprint"),
    onSuccess: onSuccess<void, string>("Sprint deleted"),
  });
};
