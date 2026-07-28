import { useMutation } from "@tanstack/react-query";

import { authKeys } from "@features/auth/api";
import { login } from "@features/auth/services";
import type { LoginRequest, LoginResponse } from "@features/auth/types";

import type { AuthMutationOptions } from "@features/auth/types";

export const useLogin = (
  options?: AuthMutationOptions<LoginResponse, LoginRequest>,
) =>
  useMutation({
    ...options,
    mutationKey: authKeys.login(),
    mutationFn: login,
    meta: {
      ...options?.meta,
      suppressGlobalErrorToast: true,
    },
  });
