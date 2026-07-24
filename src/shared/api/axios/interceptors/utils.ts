import { authEndpoints } from "@features/auth/api/endpoints";

export const isAuthRequest = (url?: string) =>
  url && Object.values(authEndpoints).some((path) => url.includes(path));
