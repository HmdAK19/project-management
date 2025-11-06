import type { AxiosInstance, AxiosRequestConfig } from "axios";
import {
  authTokenStore,
  addRequestToQueue,
  processQueue,
  parseAxiosError,
} from "@shared/api/utils";
import { setAuthHeader } from "@shared/api/axios/interceptors/authHeader";
import { ROUTES } from "@/shared/constants/routes";
import { getRefreshToken } from "@/features/auth/services";

let isRefreshing = false;

export const handleRefreshToken = async (
  axiosClient: AxiosInstance,
  originalRequest: AxiosRequestConfig & { __isRetryRequest?: boolean }
) => {
  if (isRefreshing) {
    return addRequestToQueue().then((token) => {
      setAuthHeader(originalRequest.headers, token);
      return axiosClient(originalRequest);
    });
  }

  originalRequest.__isRetryRequest = true;
  isRefreshing = true;

  try {
    const { accessToken: newToken } = await getRefreshToken();
    authTokenStore.setToken(newToken);
    processQueue(null, newToken);
    setAuthHeader(originalRequest.headers, newToken);

    return axiosClient(originalRequest);
  } catch (refreshError) {
    processQueue(refreshError, null);
    authTokenStore.clearToken();
    window.location.href = ROUTES.AUTH;

    return Promise.reject(parseAxiosError(refreshError));
  } finally {
    isRefreshing = false;
  }
};
