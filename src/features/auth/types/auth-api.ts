import type { UserInfo } from "@features/users/types";

export interface LoginRequest {
  email: string;
  password: string;
}

export type RegisterRequest = {
  name: string;
  confirmPassword: string;
} & LoginRequest;

export interface AuthResponse {
  success: boolean;
  message: string;
  accessToken: string;
  user: UserInfo;
}

export type LoginResponse = AuthResponse;

export interface RegisterResponse {
  success: boolean;
  message: string;
  user: UserInfo;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

export type AuthTab = "login" | "register";
