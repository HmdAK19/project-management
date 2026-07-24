import type { UserInfo } from "@features/users/types";
import type { ApiError } from "@shared/api/types";

import type { LoginRequest } from "./auth-api";

export interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRoutePending: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  error?: ApiError;
}
