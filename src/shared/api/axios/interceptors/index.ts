import type { AxiosInstance, AxiosError, AxiosRequestConfig } from "axios";
import { parseAxiosError } from "@shared/api/utils/parseAxiosError";
import { setAuthHeader } from "@shared/api/axios/interceptors/authHeader";
import { isAuthRequest } from "@shared/api/axios/interceptors/utils";
import { retryRequest } from "@shared/api/axios/interceptors/retryRequest";
import { handleRefreshToken } from "@shared/api/axios/interceptors/refreshToken";
import { authTokenStore } from "@shared/api/utils/authTokenStore";
import { type ApiError } from "@shared/api/types";

const RETRY_COUNT = 2;

export const setupInterceptors = (axiosClient: AxiosInstance) => {
  axiosClient.interceptors.request.use(
    (config) => {
      setAuthHeader(config.headers, authTokenStore.getToken());
      return config;
    },
    (error: AxiosError) => Promise.reject(parseAxiosError(error))
  );

  axiosClient.interceptors.response.use(
    (response) => response.data,
    async (error: AxiosError) => {
      const originalRequest = error.config as AxiosRequestConfig & {
        __isRetryRequest?: boolean;
        __retryCount?: number;
      };
      const status = error.response?.status;
      const parsedError: ApiError = parseAxiosError(error);

      if (isAuthRequest(originalRequest.url))
        return Promise.reject(parsedError);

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
    }
  );
};
