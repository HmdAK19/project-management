import { useMutation } from "@tanstack/react-query";

import { register } from "@features/auth/services";
import type { RegisterRequest, RegisterResponse } from "@features/auth/types";

import type { AuthMutationOptions } from "@features/auth/types";

export const useRegister = (
  options?: AuthMutationOptions<RegisterResponse, RegisterRequest>,
) =>
  useMutation({
    ...options,
    mutationKey: ["auth", "register"],
    mutationFn: register,
    meta: {
      ...options?.meta,
      suppressGlobalErrorToast: true,
    },
  });
