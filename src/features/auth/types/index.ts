import type { User } from "@/features/users/types";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData extends LoginData {
  name: string;
  confirmPassword: string;
}

export type UserInfo = Pick<User, "id" | "name" | "email"> | { token?: string };
