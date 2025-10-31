import type { AuthToken } from "@shared/api/types";

let accessToken: AuthToken = null;

export const authTokenStore = {
  getToken: (): AuthToken => accessToken,
  setToken: (token: AuthToken) => {
    accessToken = token;
  },
  clearToken: () => {
    accessToken = null;
  },
};
