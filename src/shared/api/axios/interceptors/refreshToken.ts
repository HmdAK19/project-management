import type { AxiosInstance, AxiosRequestConfig } from "axios";

import { notifySessionExpired, refreshAccessToken } from "@features/auth";

import { authTokenStore } from "../../utils/authTokenStore";
import { parseAxiosError } from "../../utils/parseAxiosError";
import { addRequestToQueue, processQueue } from "../../utils/tokenQueue";
import { setAuthHeader } from "./authHeader";

let isRefreshing = false;

export const handleRefreshToken = async (
  axiosClient: AxiosInstance,
  originalRequest: AxiosRequestConfig & { __isRetryRequest?: boolean },
) => {
  if (isRefreshing) {
    return addRequestToQueue().then((token) => {
      originalRequest.headers = setAuthHeader(originalRequest.headers, token);
      return axiosClient(originalRequest);
    });
  }

  originalRequest.__isRetryRequest = true;
  isRefreshing = true;
  const sessionVersion = authTokenStore.getSessionVersion();

  try {
    const { accessToken: newToken } = await refreshAccessToken();
    if (!authTokenStore.setTokenIfCurrent(newToken, sessionVersion)) {
      const staleRefreshError = new Error(
        "The refresh response belongs to an obsolete session.",
      );
      processQueue(staleRefreshError, null);
      return Promise.reject(staleRefreshError);
    }
    processQueue(null, newToken);
    originalRequest.headers = setAuthHeader(originalRequest.headers, newToken);

    return axiosClient(originalRequest);
  } catch (refreshError) {
    processQueue(refreshError, null);
    authTokenStore.clearToken();
    notifySessionExpired();

    return Promise.reject(parseAxiosError(refreshError));
  } finally {
    isRefreshing = false;
  }
};
