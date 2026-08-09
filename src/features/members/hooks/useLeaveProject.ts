import { useMutation, useQueryClient } from "@tanstack/react-query";

import { projectKeys } from "@features/projects";
import { useToast } from "@shared/hooks";

import { memberMessage } from "./memberMutationUtils";

import { leaveProject } from "../services";

export const useLeaveProject = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: leaveProject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.list() });
      showToast(memberMessage("notifications.leftProject"), "success");
    },
    onError: () => {
      showToast(memberMessage("notifications.leaveFailed"), "error");
    },
  });
};
