import { useMutation } from "@tanstack/react-query";

import { authKeys } from "@features/auth/api";
import { register } from "@features/auth/services";
import type { RegisterRequest, RegisterResponse } from "@features/auth/types";

import type { AuthMutationOptions } from "@features/auth/types";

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
