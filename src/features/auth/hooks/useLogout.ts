import { useMutation } from "@tanstack/react-query";

import { authKeys } from "@features/auth/api";
import { logout } from "@features/auth/services";
import type { LogoutResponse } from "@features/auth/types";

import type { AuthMutationOptions } from "@features/auth/types";

export const useLogout = (
  options?: AuthMutationOptions<LogoutResponse, void>,
) =>
  useMutation({
    ...options,
    mutationKey: authKeys.logout(),
    mutationFn: logout,
  });
