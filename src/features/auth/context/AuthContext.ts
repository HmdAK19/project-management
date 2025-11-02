import { createContext } from "react";
import type { UserInfo } from "@features/users/types";

export type AuthContextType = {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType | undefined>({
  user: {},
  isAuthenticated: false,
  isLoading: true,
});
