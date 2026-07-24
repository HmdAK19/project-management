import type { ProjectRole } from "./member";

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
}
