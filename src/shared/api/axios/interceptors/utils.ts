import { ENDPOINTS } from "@shared/api/endpoints";

export const isAuthRequest = (url?: string) =>
  url && Object.values(ENDPOINTS.AUTH).some((path) => url.includes(path));
