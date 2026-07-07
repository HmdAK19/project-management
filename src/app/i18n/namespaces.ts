export const NAMESPACES = {
  common: "common",
  layout: "layout",
  auth: "auth",
  project: "project",
  board: "board",
  column: "column",
} as const;

export type Namespace = (typeof NAMESPACES)[keyof typeof NAMESPACES];

export const DEFAULT_NAMESPACE: Namespace = NAMESPACES.common;
