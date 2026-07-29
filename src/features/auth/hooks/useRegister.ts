import { useMutation } from "@tanstack/react-query";

import { authKeys, register } from "@features/auth";
import type {
  RegisterRequest,
  RegisterResponse,
  AuthMutationOptions,
} from "@features/auth";

export const useRegister = (
  options?: AuthMutationOptions<RegisterResponse, RegisterRequest>,
) =>
  useMutation({
    ...options,
    mutationKey: authKeys.register(),
    mutationFn: register,
    meta: {
      ...options?.meta,
      suppressGlobalErrorToast: true,
    },
  });
