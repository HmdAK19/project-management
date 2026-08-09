import type { AxiosInstance, AxiosError, AxiosRequestConfig } from "axios";

import { type ApiError } from "../../types";
import { parseAxiosError, authTokenStore } from "../../utils";
import { setAuthHeader } from "./authHeader";
import { handleRefreshToken } from "./refreshToken";
import { retryRequest } from "./retryRequest";
import { isAuthRequest } from "./utils";

const RETRY_COUNT = 2;

export const setupInterceptors = (axiosClient: AxiosInstance) => {
  axiosClient.interceptors.request.use(
    (config) => {
      config.headers = setAuthHeader(config.headers, authTokenStore.getToken());
      return config;
    },
    (error: AxiosError) => Promise.reject(parseAxiosError(error)),
  );

  axiosClient.interceptors.response.use(
    (response) => response.data,
    async (error: AxiosError) => {
      const originalRequest = error.config as
        | (AxiosRequestConfig & {
            __isRetryRequest?: boolean;
            __retryCount?: number;
          })
        | undefined;
      const status = error.response?.status;
      const parsedError: ApiError = parseAxiosError(error);

      if (!originalRequest || isAuthRequest(originalRequest.url)) {
        return Promise.reject(parsedError);
      }

      if (
        [502, 503].includes(status!) &&
        (originalRequest.__retryCount ?? 0) < RETRY_COUNT
      ) {
        return retryRequest(axiosClient, originalRequest);
      }

      if (status === 401 && !originalRequest.__isRetryRequest) {
        return handleRefreshToken(axiosClient, originalRequest);
      }

      return Promise.reject(parsedError);
    },
  );
};
