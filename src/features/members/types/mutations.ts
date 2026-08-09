import type { ProjectRole } from "./authorization";

export interface AddMemberVariables {
  userId: string;
  role: ProjectRole;
}

export interface UpdateMemberRoleVariables {
  memberId: string;
  role: ProjectRole;
}

export interface ProjectMembersOptions {
  loadAll?: boolean;
  enabled?: boolean;
}
