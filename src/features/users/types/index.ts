import type { SystemRole } from "@features/members/types";

export type UserInfo = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
  systemRole?: SystemRole;
  color?: string;
};
export type User = UserInfo;
export * from "./users-api";
