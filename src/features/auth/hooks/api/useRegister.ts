import { useMutation } from "@tanstack/react-query";
import { register } from "@features/auth/services";
import type { RegisterRequest, RegisterResponse } from "@features/auth/types";
import type { ApiError } from "@/shared/api/types";

export const useRegister = () =>
  useMutation<RegisterResponse, ApiError, RegisterRequest>({
    mutationFn: register,
  });
