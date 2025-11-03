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
  accessToken: string;
  userInfo: UserInfo;
};
