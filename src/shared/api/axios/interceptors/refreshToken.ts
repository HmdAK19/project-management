import type { AxiosInstance, AxiosRequestConfig } from "axios";
import {
  authTokenStore,
  addRequestToQueue,
  processQueue,
  parseAxiosError,
} from "@shared/api/utils";
import { setAuthHeader } from "@shared/api/axios/interceptors/authHeader";
import { notifySessionExpired } from "@/features/auth/context/authEvents";
import { refreshAccessToken } from "@/features/auth/services";

let isRefreshing = false;

export const handleRefreshToken = async (
  axiosClient: AxiosInstance,
  originalRequest: AxiosRequestConfig & { __isRetryRequest?: boolean }
) => {
  if (isRefreshing) {
    return addRequestToQueue().then((token) => {
      originalRequest.headers = setAuthHeader(originalRequest.headers, token);
      return axiosClient(originalRequest);
    });
  }

  originalRequest.__isRetryRequest = true;
  isRefreshing = true;

  try {
    const { accessToken: newToken } = await refreshAccessToken();
    authTokenStore.setToken(newToken);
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