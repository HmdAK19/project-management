import type {
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  RegisterRequest,
  RegisterResponse,
} from "@features/auth/types";
import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import { refreshClient } from "@/shared/api/axios/refreshClient";
import { parseAxiosError } from "@/shared/api/utils";

export const login = (data: LoginRequest): Promise<LoginResponse> =>
  axiosClient.post(ENDPOINTS.AUTH.LOGIN, data);

export const register = (data: RegisterRequest): Promise<RegisterResponse> =>
  axiosClient.post(ENDPOINTS.AUTH.REGISTER, data);

export const logout = (): Promise<LogoutResponse> =>
  axiosClient.post(ENDPOINTS.AUTH.LOGOUT);

export const refreshAccessToken = async (): Promise<LoginResponse> => {
  try {
    const response = await refreshClient.post<LoginResponse>(
      ENDPOINTS.AUTH.REFRESH
    );
    return response.data;
  } catch (error) {
    throw parseAxiosError(error);
  }
};