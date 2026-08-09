import { AxiosHeaders } from "axios";

import type { AuthToken } from "@shared/api/types";

export const setAuthHeader = (
  headers: unknown,
  token: AuthToken,
): AxiosHeaders => {
  const nextHeaders = AxiosHeaders.from(
    headers as Parameters<typeof AxiosHeaders.from>[0],
  );

  if (token) {
    nextHeaders.set("Authorization", `Bearer ${token}`);
  } else {
    nextHeaders.delete("Authorization");
  }

  return nextHeaders;
};
