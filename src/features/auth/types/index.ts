import type { UserInfo } from "@/features/users/types";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData extends LoginData {
  name: string;
  confirmPassword: string;
}

export interface RefreshResponse {
  accessToken: string;
  userInfo: UserInfo;
}
