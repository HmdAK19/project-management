import type {
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  RegisterRequest,
  RegisterResponse,
} from "@features/auth/types";
import { authEndpoints } from "@features/auth/api/endpoints";
import axiosClient from "@shared/api/axios/axiosClient";
import { refreshClient } from "@shared/api/axios/refreshClient";
import { parseAxiosError } from "@shared/api/utils";

export const login = (data: LoginRequest): Promise<LoginResponse> =>
  axiosClient.post(authEndpoints.login, data);

export const register = (data: RegisterRequest): Promise<RegisterResponse> =>
  axiosClient.post(authEndpoints.register, data);

export const logout = (): Promise<LogoutResponse> =>
  axiosClient.post(authEndpoints.logout);

export const refreshAccessToken = async (): Promise<LoginResponse> => {
  try {
    const response = await refreshClient.post<LoginResponse>(
      authEndpoints.refresh,
    );
    return response.data;
  } catch (error) {
    throw parseAxiosError(error);
  }
};
