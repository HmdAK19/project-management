import type { UserInfo } from "@/features/users/types";

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  confirmPassword: string;
} & LoginRequest;

export type AuthResponse = {
  success: boolean;
  message: string;
  accessToken: string;
  user: UserInfo;
};

export type LoginResponse = AuthResponse;

export type RegisterResponse = {
  success: boolean;
  message: string;
  user: UserInfo;
};

export type LogoutResponse = {
  success: boolean;
  message: string;
};

export type AuthTab = "login" | "register";