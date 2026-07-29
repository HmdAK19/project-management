import type { AxiosInstance, AxiosRequestConfig } from "axios";

const RETRY_DELAY = 1000;

export const retryRequest = async (
  axiosClient: AxiosInstance,
  originalRequest: AxiosRequestConfig & { __retryCount?: number },
) => {
  originalRequest.__retryCount = (originalRequest.__retryCount ?? 0) + 1;
  await new Promise((res) => setTimeout(res, RETRY_DELAY));
  return axiosClient(originalRequest);
};
