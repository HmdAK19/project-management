import type { UserInfo } from "@/features/users/types";

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  confirmPassword: string;
} & LoginRequest;

export type LoginResponse = {
  success: boolean;
  message: string;
  accessToken: string;
  user: UserInfo;
};

export type RegisterResponse = {
  success: boolean;
  message: string;
  user: UserInfo;
};

export type AuthTab = "login" | "register";
