import { useMutation, useQueryClient } from "@tanstack/react-query";

import { userKeys } from "@features/users/api";
import { updateUserSystemRole } from "@features/users/services";
import type { UserInfo } from "@features/users/types";
import { useToast } from "@shared/hooks/useToast";

export const useUpdateSystemRole = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  return useMutation({
    mutationFn: ({
      userId,
      systemRole,
    }: {
      userId: string;
      systemRole: NonNullable<UserInfo["systemRole"]>;
    }) => updateUserSystemRole(userId, systemRole),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      showToast("User access updated", "success");
    },
    onError: (error) =>
      showToast(error instanceof Error ? error.message : "Could not update access", "error"),
  });
};
