import { createContext } from "react";
import type { UserInfo } from "@features/users/types";
import type { LoginRequest } from "@features/auth/types";
import type { ApiError } from "@/shared/api/types";

interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRoutePending: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  error?: ApiError;
}

export const AuthContext = createContext<AuthContextType | undefined>({
  user: null,
  isAuthenticated: false,
  isRoutePending: true,
  isLoading: false,
  login: async () => {},
  logout: async () => {},
});
