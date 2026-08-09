import { useMutation } from "@tanstack/react-query";

import { optimisticUpdate } from "@shared/api/react-query";

import { startSprint } from "../services";
import type { Sprint } from "../types";
import { sprintMessage, useSprintMutation } from "./sprintMutationUtils";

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
    onError: onError(sprintMessage("startFailed")),
    onSuccess: onSuccess<void, string>(sprintMessage("started")),
  });
};
