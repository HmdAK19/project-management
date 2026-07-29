import { useMutation } from "@tanstack/react-query";

import type {
  LoginRequest,
  LoginResponse,
  AuthMutationOptions,
} from "@features/auth";
import { authKeys, login } from "@features/auth";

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
