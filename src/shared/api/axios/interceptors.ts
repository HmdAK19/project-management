import type { AxiosInstance } from "axios";

export const setupInterceptors = (axiosClient: AxiosInstance) => {
  axiosClient.interceptors.request.use(
    (config) => {

      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {

      return Promise.reject(error);
    }
  );
};
