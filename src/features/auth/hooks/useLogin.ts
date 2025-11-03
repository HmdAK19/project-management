import { useMutation } from "@tanstack/react-query";
import { login } from "@features/auth/services";
import type { LoginRequest } from "@features/auth/types";
import type { UserInfo } from "@/features/users/types";

export const useLogin = () =>
  useMutation<UserInfo, Error, LoginRequest>({
    mutationFn: login,
  });
