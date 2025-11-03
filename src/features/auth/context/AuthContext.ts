import { createContext } from "react";
import type { UserInfo } from "@features/users/types";
import type { LoginRequest } from "@features/auth/types";

export type AuthContextType = {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRoutePending: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>({
  user: {},
  isAuthenticated: false,
  isRoutePending: true,
  isLoading: false,
  login: async () => {},
  logout: async () => {},
});
