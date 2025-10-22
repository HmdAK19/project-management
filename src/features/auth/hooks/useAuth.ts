import { useMutation } from "@tanstack/react-query";
import { login, register } from "@features/auth/services";
import type { LoginData, RegisterData, User } from "@features/auth/types";

export const useLogin = () =>
  useMutation<User, Error, LoginData>({
    mutationFn: login,
  });

export const useRegister = () =>
  useMutation<User, Error, RegisterData>({
    mutationFn: register,
  });
