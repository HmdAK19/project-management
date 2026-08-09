import type { AuthToken } from "../types";

let accessToken: AuthToken = null;
let sessionVersion = 0;

export const authTokenStore = {
  getToken: (): AuthToken => accessToken,
  getSessionVersion: () => sessionVersion,
  startSession: (token: string) => {
    sessionVersion += 1;
    accessToken = token;
    return sessionVersion;
  },
  setTokenIfCurrent: (token: string, expectedVersion: number) => {
    if (sessionVersion !== expectedVersion) return false;
    accessToken = token;
    return true;
  },
  invalidateSession: () => {
    sessionVersion += 1;
    return sessionVersion;
  },
  clearTokenIfCurrent: (expectedVersion: number) => {
    if (sessionVersion !== expectedVersion) return false;
    accessToken = null;
    return true;
  },
  clearToken: () => {
    sessionVersion += 1;
    accessToken = null;
    return sessionVersion;
  },
};
