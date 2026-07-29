import { useMutation } from "@tanstack/react-query";

import {
  authKeys,
  logout,
  type LogoutResponse,
  type AuthMutationOptions,
} from "@features/auth";

export const useLogout = (
  options?: AuthMutationOptions<LogoutResponse, void>,
) =>
  useMutation({
    ...options,
    mutationKey: authKeys.logout(),
    mutationFn: logout,
  });
