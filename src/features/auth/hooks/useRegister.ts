import { useMutation } from "@tanstack/react-query";
import { register } from "@features/auth/services";
import type { RegisterData } from "@features/auth/types";
import type { UserInfo } from "@/features/users/types";

export const useRegister = () =>
  useMutation<UserInfo, Error, RegisterData>({
    mutationFn: register,
  });
