import { useMutation } from "@tanstack/react-query";

import { startSprint } from "@features/sprints/services";
import type { Sprint } from "@features/sprints/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useSprintMutation } from "./sprintMutationUtils";

export const useStartSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintMutation(projectId);

  return useMutation({
    mutationFn: startSprint,
    onMutate: (variables) =>
      optimisticUpdate<Sprint[], string, string>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (id) => id,
        updateCache: (sprints, activeSprintId) =>
          sprints?.map((sprint) => ({
            ...sprint,
            status:
              sprint.id === activeSprintId
                ? "active"
                : sprint.status === "active"
                  ? "future"
                  : sprint.status,
          })),
      }),
    onError: onError("Failed to start sprint"),
    onSuccess: onSuccess<void, string>("Sprint started"),
  });
};
