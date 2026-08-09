import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "@app/store";
import { clearActiveProject } from "@features/projects";
import type { UserInfo } from "@features/users";
import type { ApiError } from "@shared/api/types";
import { authTokenStore } from "@shared/api/utils";

import { useLogin, useLogout, useRegister } from "../hooks";
import { refreshAccessToken } from "../services";
import type { LoginRequest, RegisterRequest } from "../types";
import { AuthContext, AUTH_SESSION_EXPIRED_EVENT } from "./";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch<AppDispatch>();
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
  const {
    error: registerError,
    isPending: isRegisterPending,
    mutateAsync: registerUser,
  } = useRegister();

  const clearClientState = useCallback(() => {
    queryClient.clear();
    dispatch(clearActiveProject());
    setUser(null);
    setIsAuthenticated(false);
  }, [dispatch, queryClient]);

  const clearSession = useCallback(() => {
    authTokenStore.clearToken();
    clearClientState();
  }, [clearClientState]);

  const establishSession = useCallback(
    (accessToken: string, userInfo: UserInfo) => {
      authTokenStore.startSession(accessToken);
      setUser(userInfo);
      setIsAuthenticated(true);
      setSessionError(undefined);
    },
    [],
  );

  const refreshSession = useCallback(async () => {
    const sessionVersion = authTokenStore.getSessionVersion();
    setIsRoutePending(true);
    setSessionError(undefined);
    try {
      const session = await refreshAccessToken(true);
      if (authTokenStore.getSessionVersion() !== sessionVersion) return;

      if (session) establishSession(session.accessToken, session.user);
      else clearSession();
    } catch (refreshError) {
      if (authTokenStore.getSessionVersion() !== sessionVersion) return;

      // Having no refresh cookie on the first visit is an expected anonymous state.
      const apiError = refreshError as ApiError;
      if (apiError.status === 401) {
        clearSession();
      } else {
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
    [clearSession, establishSession, loginUser],
  );

  const register = useCallback(
    async (data: RegisterRequest): Promise<UserInfo> => {
      setSessionError(undefined);
      try {
        const { accessToken, user: userInfo } = await registerUser(data);
        establishSession(accessToken, userInfo);
        return userInfo;
      } catch (registrationError) {
        clearSession();
        throw registrationError;
      }
    },
    [clearSession, establishSession, registerUser],
  );

  const logout = useCallback(async (): Promise<void> => {
    setSessionError(undefined);
    const logoutSessionVersion = authTokenStore.invalidateSession();
    clearClientState();
    try {
      await logoutUser();
    } finally {
      authTokenStore.clearTokenIfCurrent(logoutSessionVersion);
    }
  }, [clearClientState, logoutUser]);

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
        handleSessionExpired,
      );
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isRoutePending,
      sessionError,
      retrySession: refreshSession,
      isLoading: isLoginPending || isRegisterPending || isLogoutPending,
      login,
      register,
      logout,
      error:
        sessionError ?? loginError ?? registerError ?? logoutError ?? undefined,
    }),
    [
      user,
      isAuthenticated,
      isRoutePending,
      refreshSession,
      isLoginPending,
      isRegisterPending,
      isLogoutPending,
      login,
      register,
      logout,
      sessionError,
      loginError,
      registerError,
      logoutError,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
