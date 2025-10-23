import { useMutation } from "@tanstack/react-query";
import { login, register } from "@features/auth/services";
import type { LoginData, RegisterData, UserInfo } from "@features/auth/types";

export const useLogin = () =>
  useMutation<UserInfo, Error, LoginData>({
    mutationFn: login,
  });

export const useRegister = () =>
  useMutation<UserInfo, Error, RegisterData>({
    mutationFn: register,
  });
