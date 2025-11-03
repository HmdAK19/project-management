import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "@features/auth/types";
import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import { refreshClient } from "@/shared/api/axios/refreshClient";
import type { UserInfo } from "@/features/users/types";

export const login = (data: LoginRequest): Promise<LoginResponse> =>
  axiosClient.post(ENDPOINTS.AUTH.LOGIN, data);

export const register = (data: RegisterRequest): Promise<UserInfo> =>
  axiosClient.post(ENDPOINTS.AUTH.REGISTER, data);

export const logout = (): Promise<void> =>
  axiosClient.post(ENDPOINTS.AUTH.LOGOUT);

export const getRefreshToken = async (): Promise<LoginResponse> => {
  const response = await refreshClient.post(ENDPOINTS.AUTH.REFRESH);
  return response.data;
};
