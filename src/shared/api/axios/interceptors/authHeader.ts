import { AxiosHeaders } from "axios";
import type { AuthToken } from "@shared/api/types";

export const setAuthHeader = (headers: unknown, token: AuthToken) => {
  if (!token) return;

  if (headers instanceof AxiosHeaders) {
    headers.set("Authorization", `Bearer ${token}`);
  } else {
    headers = new AxiosHeaders({
      Authorization: `Bearer ${token}`,
    });
  }
};
