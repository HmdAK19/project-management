import type { LoginData, RegisterData, UserInfo } from "@features/auth/types";
import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export const login = (data: LoginData): Promise<UserInfo> =>
  axiosClient.post(ENDPOINTS.AUTH.LOGIN, data);

export const register = (data: RegisterData): Promise<UserInfo> =>
  axiosClient.post(ENDPOINTS.AUTH.REGISTER, data);
