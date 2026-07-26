import type { UserInfo } from "@features/users/types";
import type { ApiError } from "@shared/api/types";

import type { LoginRequest, RegisterRequest } from "./auth-api";

export interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRoutePending: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<UserInfo>;
  logout: () => Promise<void>;
  error?: ApiError;
}
