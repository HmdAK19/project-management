import type {
  LoginData,
  RefreshResponse,
  RegisterData,
} from "@features/auth/types";
import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import { refreshClient } from "@/shared/api/axios/refreshClient";
import type { UserInfo } from "@/features/users/types";

export const login = (data: LoginData): Promise<UserInfo> =>
  axiosClient.post(ENDPOINTS.AUTH.LOGIN, data);

export const register = (data: RegisterData): Promise<UserInfo> =>
  axiosClient.post(ENDPOINTS.AUTH.REGISTER, data);

export const getRefreshToken = async (): Promise<RefreshResponse> => {
  const response = await refreshClient.post(ENDPOINTS.AUTH.REFRESH);
  return response.data;
};
