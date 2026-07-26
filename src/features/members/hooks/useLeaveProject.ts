import { useMutation, useQueryClient } from "@tanstack/react-query";

import { leaveProject } from "@features/members/services";
import { projectKeys } from "@features/projects/api";
import { useToast } from "@shared/hooks/useToast";

export const useLeaveProject = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: leaveProject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.list() });
      showToast("You left the project", "success");
    },
    onError: () => {
      showToast("Could not leave the project", "error");
    },
  });
};
