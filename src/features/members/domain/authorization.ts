import type {
  ProjectPermission,
  ProjectRole,
} from "@features/members/types";

const ROLE_PERMISSIONS: Record<ProjectRole, readonly ProjectPermission[]> = {
  OWNER: [
    "project.read",
    "project.update",
    "project.delete",
    "member.manage",
    "board.manage",
    "sprint.manage",
    "task.manage",
    "document.manage",
    "activity.read",
  ],
  ADMIN: [
    "project.read",
    "project.update",
    "member.manage",
    "board.manage",
    "sprint.manage",
    "task.manage",
    "document.manage",
    "activity.read",
  ],
  MEMBER: [
    "project.read",
    "task.manage",
    "document.manage",
    "activity.read",
  ],
  VIEWER: ["project.read", "activity.read"],
};

export const hasProjectPermission = (
  role: ProjectRole | undefined,
  permission: ProjectPermission,
) => Boolean(role && ROLE_PERMISSIONS[role].includes(permission));

export const getAssignableProjectRoles = (
  role: ProjectRole | undefined,
): ProjectRole[] => {
  if (role === "OWNER") return ["ADMIN", "MEMBER", "VIEWER"];
  if (role === "ADMIN") return ["MEMBER", "VIEWER"];
  return [];
};
