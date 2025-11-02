import { useState, useEffect, useRef, useCallback } from "react";
import { AuthContext } from "@features/auth/context/AuthContext";
import { authTokenStore } from "@shared/api/utils/authTokenStore";
import { getRefreshToken } from "@features/auth/services";
import type { UserInfo } from "@features/users/types";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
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
      setIsLoading(false);
    }
  }, [clearSession]);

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
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
