import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks";

import { memberKeys } from "../api";
import { transferProjectOwnership } from "../services";
import { getMemberErrorMessage, memberMessage } from "./memberMutationUtils";

export const useTransferProjectOwnership = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (memberId: string) =>
      transferProjectOwnership(projectId, memberId),
    onError: (error) =>
      showToast(
        getMemberErrorMessage(
          error,
          memberMessage("notifications.ownershipTransferFailed"),
        ),
        "error",
      ),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: memberKeys.list(projectId),
      });
      showToast(memberMessage("notifications.ownershipTransferred"), "success");
    },
  });
};
