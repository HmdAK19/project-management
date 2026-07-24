export type BoardSprintFilter =
  | "all"
  | "active"
  | "backlog"
  | `sprint:${string}`;
