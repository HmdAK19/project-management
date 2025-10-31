import type { AxiosInstance, AxiosRequestConfig } from "axios";
import type { AuthToken, RefreshResponse } from "@shared/api/types";
import { authTokenStore } from "@shared/api/utils/authTokenStore";
import { refreshClient } from "@shared/api/axios/refreshClient";
import { setAuthHeader } from "@shared/api/utils/setAuthHeader";
import { addRequestToQueue, processQueue } from "@shared/api/utils/tokenQueue";
import { authEndpoints } from "@shared/api/endpoints/authEndpoints";
import { API_BASE_URL } from "@/shared/config/env";
import { ROUTES } from "@/shared/constants/routes";

const authPagePath = `${API_BASE_URL}${ROUTES.AUTH}`;
let isRefreshing = false;

export const setupInterceptors = (axiosClient: AxiosInstance) => {
  axiosClient.interceptors.request.use(
    (config) => {
      const token: AuthToken = authTokenStore.getToken();
      setAuthHeader(config.headers, token);

      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosClient.interceptors.response.use(
    (response) => response.data,
    async (error) => {
      const originalRequest = error.config as AxiosRequestConfig & {
        __isRetryRequest?: boolean;
      };

      const authPaths = Object.values(authEndpoints);
      if (authPaths.some((path) => originalRequest.url?.includes(path))) {
        return Promise.reject(error);
      }

      if (error.response?.status === 401 && !originalRequest.__isRetryRequest) {
        if (isRefreshing) {
          return addRequestToQueue().then((token) => {
            setAuthHeader(originalRequest.headers, token);
            return axiosClient(originalRequest);
          });
        }

        originalRequest.__isRetryRequest = true;
        isRefreshing = true;

        try {
          const resp = await refreshClient.post<RefreshResponse>(
            authEndpoints.REFRESH
          );
          const newToken = resp.data.accessToken;
          authTokenStore.setToken(newToken);
          processQueue(null, newToken);
          setAuthHeader(originalRequest.headers, newToken);

          return axiosClient(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          authTokenStore.clearToken();
          window.location.href = authPagePath;

          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );
};
