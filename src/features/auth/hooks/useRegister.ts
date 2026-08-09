import { useMutation } from "@tanstack/react-query";

import { authKeys } from "../api";
import { register } from "../services";
import type {
  RegisterRequest,
  RegisterResponse,
  AuthMutationOptions,
} from "../types";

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
