import type { UserInfo } from "@features/users";
import type { ApiError } from "@shared/api/types";

import type { LoginRequest, RegisterRequest } from "./auth-api";

export interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRoutePending: boolean;
  sessionError?: ApiError;
  retrySession: () => Promise<void>;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<UserInfo>;
  logout: () => Promise<void>;
  error?: ApiError;
}
