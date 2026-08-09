import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";

import { memberKeys } from "../api";
import { transferProjectOwnership } from "../services";
import { getMemberErrorMessage } from "./memberMutationUtils";

export const useTransferProjectOwnership = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (memberId: string) =>
      transferProjectOwnership(projectId, memberId),
    onError: (error) =>
      showToast(
        getMemberErrorMessage(error, "Could not transfer ownership"),
        "error",
      ),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: memberKeys.list(projectId),
      });
      showToast("Project ownership transferred", "success");
    },
  });
};
