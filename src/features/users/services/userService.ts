import axiosClient from "@shared/api/axios/axiosClient";
import { userEndpoints } from "@features/users/api";
import type { UserInfo } from "@features/users/types";

export const getUsers = async () =>
  (await axiosClient.get<UserInfo[]>(userEndpoints.root)).data;

export const updateUserSystemRole = async (
  userId: string,
  systemRole: NonNullable<UserInfo["systemRole"]>,
) =>
  (
    await axiosClient.patch<UserInfo>(userEndpoints.systemRole(userId), {
      systemRole,
    })
  ).data;
