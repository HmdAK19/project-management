import { authEndpoints } from "@features/auth";

export const isAuthRequest = (url?: string) =>
  url && Object.values(authEndpoints).some((path) => url.includes(path));
