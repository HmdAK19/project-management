import { useMutation } from "@tanstack/react-query";

import { authKeys } from "../api";
import { logout } from "../services";
import type { LogoutResponse, AuthMutationOptions } from "../types";

export const useLogout = (
  options?: AuthMutationOptions<LogoutResponse, void>,
) =>
  useMutation({
    ...options,
    mutationKey: authKeys.logout(),
    mutationFn: logout,
  });
