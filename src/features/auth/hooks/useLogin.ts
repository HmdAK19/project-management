import { useMutation } from "@tanstack/react-query";

import { authKeys } from "../api";
import { login } from "../services";
import type {
  LoginRequest,
  LoginResponse,
  AuthMutationOptions,
} from "../types";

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
