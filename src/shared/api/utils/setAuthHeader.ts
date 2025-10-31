import { AxiosHeaders } from "axios";
import type { AuthToken } from "@shared/api/types";

export const setAuthHeader = (headers: unknown, token: AuthToken) => {
  if (!token) return;

  if (headers instanceof AxiosHeaders) {
    headers.set("Authorization", `Bearer ${token}`);
  } else {
    //if (typeof headers === "object" && headers !== null) {
    // (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    headers = new AxiosHeaders({
      Authorization: `Bearer ${token}`,
    });
  }
};
