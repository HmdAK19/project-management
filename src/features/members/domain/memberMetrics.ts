import type { UserInfo } from "@features/users/types";

import type { ProjectMember } from "../types";

export interface MemberMetrics {
  administrators: number;
  members: number;
  openAssignments: number;
}

export const getMemberOpenWork = (member: ProjectMember) =>
  Math.max(0, member.workload - member.completed);

export const getMemberCapacity = (member: ProjectMember) =>
  Math.min(100, getMemberOpenWork(member) * 20);

export const filterMembers = (members: ProjectMember[], query: string) => {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return members.filter((member) =>
    `${member.user.name} ${member.user.email}`
      .toLocaleLowerCase()
      .includes(normalizedQuery),
  );
};

export const getUsersAvailableForProject = (
  users: UserInfo[],
  members: ProjectMember[],
) => {
  const memberUserIds = new Set(members.map((member) => member.userId));
  return users.filter((user) => !memberUserIds.has(user.id));
};

export const getMemberMetrics = (
  members: ProjectMember[],
): MemberMetrics => ({
  administrators: members.filter((member) => member.role === "ADMIN").length,
  members: members.length,
  openAssignments: members.reduce(
    (sum, member) => sum + getMemberOpenWork(member),
    0,
  ),
});
