import { useState, useEffect, useRef, useCallback } from "react";
import { AuthContext } from "@features/auth/context/AuthContext";
import { authTokenStore } from "@shared/api/utils/authTokenStore";
import { getRefreshToken } from "@features/auth/services";
import type { UserInfo } from "@features/users/types";
import type { LoginRequest } from "@features/auth/types";
import {
  login as loginUser,
  logout as logoutUser,
} from "@features/auth/services";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRoutePending, setIsRoutePending] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const isFirstRun = useRef(true);

  const clearSession = useCallback(() => {
    authTokenStore.clearToken();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const { accessToken, userInfo } = await getRefreshToken();
      authTokenStore.setToken(accessToken);
      setUser(userInfo);
      setIsAuthenticated(true);
    } catch {
      clearSession();
    } finally {
      setIsRoutePending(false);
    }
  }, [clearSession]);

  const login = useCallback(
    async (data: LoginRequest) => {
      try {
        setIsLoading(true);
        const { accessToken, userInfo } = await loginUser(data);
        authTokenStore.setToken(accessToken);
        setUser(userInfo);
        setIsAuthenticated(true);
      } catch (error) {
        clearSession();
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [clearSession]
  );

  const logout = async () => {
    setIsLoading(true);
    await logoutUser();
    clearSession();
    setIsLoading(false);
  };

  useEffect(() => {
    if (!isFirstRun.current) return;
    isFirstRun.current = false;

    refreshSession();
  }, [refreshSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isRoutePending,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
