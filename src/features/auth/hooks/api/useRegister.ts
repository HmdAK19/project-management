import { useMutation } from "@tanstack/react-query";
import { register } from "@features/auth/services";
import type { RegisterRequest, RegisterResponse } from "@features/auth/types";
import type { ApiError } from "@/shared/api/types";
import { useToast } from "@/shared/hooks/useToast";

export const useRegister = () => {
  const { showToast } = useToast();

  return useMutation<RegisterResponse, ApiError, RegisterRequest>({
    mutationFn: register,
    onSuccess: ({ message }) => {
      showToast(message, "success");
    },
    onError: (error) => {
      showToast(error.message, "error");
    },
  });
};