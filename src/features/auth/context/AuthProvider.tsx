import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AuthContext } from "@features/auth/context/AuthContext";
import { AUTH_SESSION_EXPIRED_EVENT } from "@features/auth/context/authEvents";
import { authTokenStore } from "@shared/api/utils";
import { refreshAccessToken } from "@features/auth/services";
import { useLogin } from "@features/auth/hooks/useLogin";
import { useLogout } from "@features/auth/hooks/useLogout";
import type { UserInfo } from "@features/users/types";
import type { LoginRequest } from "@features/auth/types";
import type { ApiError } from "@/shared/api/types";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRoutePending, setIsRoutePending] = useState(true);
  const [sessionError, setSessionError] = useState<ApiError>();
  const didInitialize = useRef(false);
  const {
    error: loginError,
    isPending: isLoginPending,
    mutateAsync: loginUser,
  } = useLogin();
  const {
    error: logoutError,
    isPending: isLogoutPending,
    mutateAsync: logoutUser,
  } = useLogout();

  const clearSession = useCallback(() => {
    authTokenStore.clearToken();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const establishSession = useCallback(
    (accessToken: string, userInfo: UserInfo) => {
      authTokenStore.setToken(accessToken);
      setUser(userInfo);
      setIsAuthenticated(true);
      setSessionError(undefined);
    },
    []
  );

  const refreshSession = useCallback(async () => {
    try {
      const { accessToken, user: userInfo } = await refreshAccessToken();
      establishSession(accessToken, userInfo);
    } catch (refreshError) {
      clearSession();
      // Having no refresh cookie on the first visit is an expected anonymous state.
      const apiError = refreshError as ApiError;
      if (apiError.status && apiError.status !== 401) {
        setSessionError(apiError);
      }
    } finally {
      setIsRoutePending(false);
    }
  }, [clearSession, establishSession]);

  const login = useCallback(
    async (data: LoginRequest): Promise<void> => {
      setSessionError(undefined);
      try {
        const { accessToken, user: userInfo } = await loginUser(data);
        establishSession(accessToken, userInfo);
      } catch (loginError) {
        clearSession();
        throw loginError;
      }
    },
    [clearSession, establishSession, loginUser]
  );

  const logout = useCallback(async (): Promise<void> => {
    setSessionError(undefined);
    try {
      await logoutUser();
    } finally {
      // Local credentials must always be removed, even if the server is offline.
      clearSession();
    }
  }, [clearSession, logoutUser]);

  useEffect(() => {
    if (didInitialize.current) return;
    didInitialize.current = true;
    void refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    const handleSessionExpired = () => {
      clearSession();
      setIsRoutePending(false);
    };

    window.addEventListener(AUTH_SESSION_EXPIRED_EVENT, handleSessionExpired);
    return () =>
      window.removeEventListener(
        AUTH_SESSION_EXPIRED_EVENT,
        handleSessionExpired
      );
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isRoutePending,
      isLoading: isLoginPending || isLogoutPending,
      login,
      logout,
      error: sessionError ?? loginError ?? logoutError ?? undefined,
    }),
    [
      user,
      isAuthenticated,
      isRoutePending,
      isLoginPending,
      isLogoutPending,
      login,
      logout,
      sessionError,
      loginError,
      logoutError,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
