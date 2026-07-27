export const NAMESPACES = {
  common: "common",
  layout: "layout",
  auth: "auth",
  project: "project",
  board: "board",
  column: "column",
  activity: "activity",
  analytics: "analytics",
  backlog: "backlog",
  dashboard: "dashboard",
  documents: "documents",
  issues: "issues",
  members: "members",
  settings: "settings",
  sprints: "sprints",
  tasks: "tasks",
  timeline: "timeline",
  users: "users",
} as const;

export type Namespace = (typeof NAMESPACES)[keyof typeof NAMESPACES];

export const DEFAULT_NAMESPACE: Namespace = NAMESPACES.common;
