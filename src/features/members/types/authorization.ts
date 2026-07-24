export type SystemRole = "USER" | "SYSTEM_ADMIN";

export type ProjectRole = "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";

export type ProjectPermission =
  | "project.read"
  | "project.update"
  | "project.delete"
  | "member.manage"
  | "board.manage"
  | "sprint.manage"
  | "task.manage"
  | "document.manage"
  | "activity.read";
