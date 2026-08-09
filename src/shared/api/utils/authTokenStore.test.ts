import { describe, expect, it } from "vitest";

import { authTokenStore } from "./authTokenStore";

describe("authTokenStore", () => {
  it("rejects a refresh token from an obsolete session", () => {
    authTokenStore.clearToken();
    const refreshSessionVersion = authTokenStore.getSessionVersion();

    authTokenStore.startSession("new-login-token");

    expect(
      authTokenStore.setTokenIfCurrent(
        "stale-refresh-token",
        refreshSessionVersion,
      ),
    ).toBe(false);
    expect(authTokenStore.getToken()).toBe("new-login-token");
  });

  it("invalidates an in-flight refresh when the session is cleared", () => {
    authTokenStore.startSession("expired-token");
    const refreshSessionVersion = authTokenStore.getSessionVersion();

    authTokenStore.clearToken();

    expect(
      authTokenStore.setTokenIfCurrent(
        "late-refresh-token",
        refreshSessionVersion,
      ),
    ).toBe(false);
    expect(authTokenStore.getToken()).toBeNull();
  });

  it("does not let logout cleanup remove a newer login token", () => {
    authTokenStore.startSession("logout-request-token");
    const logoutSessionVersion = authTokenStore.invalidateSession();

    authTokenStore.startSession("new-login-token");

    expect(
      authTokenStore.clearTokenIfCurrent(logoutSessionVersion),
    ).toBe(false);
    expect(authTokenStore.getToken()).toBe("new-login-token");
  });
});
