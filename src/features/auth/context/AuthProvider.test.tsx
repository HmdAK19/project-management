import { act, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/renderWithProviders";
import { authTokenStore } from "@shared/api/utils";

import { useAuth } from "../hooks/useAuth";
import type { AuthContextType, LoginResponse } from "../types";
import { AuthProvider } from "./AuthProvider";

const mocks = vi.hoisted(() => ({
  login: vi.fn(),
  logout: vi.fn(),
  register: vi.fn(),
  refresh: vi.fn(),
}));

vi.mock("../hooks", () => ({
  useLogin: () => ({
    error: undefined,
    isPending: false,
    mutateAsync: mocks.login,
  }),
  useLogout: () => ({
    error: undefined,
    isPending: false,
    mutateAsync: mocks.logout,
  }),
  useRegister: () => ({
    error: undefined,
    isPending: false,
    mutateAsync: mocks.register,
  }),
}));

vi.mock("../services", () => ({
  refreshAccessToken: mocks.refresh,
}));

const loginSession: LoginResponse = {
  success: true,
  message: "signed in",
  accessToken: "login-token",
  user: { id: "login-user", name: "Login User", email: "login@example.com" },
};

const refreshSession: LoginResponse = {
  success: true,
  message: "refreshed",
  accessToken: "refresh-token",
  user: {
    id: "refresh-user",
    name: "Refresh User",
    email: "refresh@example.com",
  },
};

const createDeferred = <T,>() => {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((promiseResolve, promiseReject) => {
    resolve = promiseResolve;
    reject = promiseReject;
  });
  return { promise, resolve, reject };
};

describe("AuthProvider", () => {
  afterEach(() => {
    authTokenStore.clearToken();
  });

  it("does not let a late bootstrap refresh overwrite a new login", async () => {
    const bootstrap = createDeferred<LoginResponse | null>();
    mocks.refresh.mockReturnValueOnce(bootstrap.promise);
    mocks.login.mockResolvedValueOnce(loginSession);

    let auth!: AuthContextType;
    const Probe = () => {
      auth = useAuth();
      return null;
    };
    renderWithProviders(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await waitFor(() => expect(mocks.refresh).toHaveBeenCalledOnce());

    await act(() =>
      auth.login({ email: "login@example.com", password: "secret" }),
    );
    await act(async () => bootstrap.resolve(refreshSession));

    expect(auth.user?.id).toBe("login-user");
    expect(authTokenStore.getToken()).toBe("login-token");
  });

  it("keeps a transient bootstrap failure distinct from an anonymous session", async () => {
    const sessionVersion = authTokenStore.getSessionVersion();
    const networkError = {
      type: "NETWORK",
      code: "NETWORK_ERROR",
      message: "Network error.",
      timestamp: new Date().toISOString(),
    } as const;
    mocks.refresh.mockRejectedValueOnce(networkError);

    let auth!: AuthContextType;
    const Probe = () => {
      auth = useAuth();
      return null;
    };
    renderWithProviders(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await waitFor(() => expect(auth.isRoutePending).toBe(false));

    expect(auth.sessionError).toEqual(networkError);
    expect(auth.isAuthenticated).toBe(false);
    expect(authTokenStore.getSessionVersion()).toBe(sessionVersion);
  });
});
