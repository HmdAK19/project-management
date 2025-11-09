import type { MuiColor } from "@app/theme/types";

export const PROJECT_STATUS = {
  ACTIVE: "ACTIVE",
  COMPLETED: "COMPLETED",
  ARCHIVED: "ARCHIVED",
} as const;

export type ProjectStatus =
  (typeof PROJECT_STATUS)[keyof typeof PROJECT_STATUS];

export const ProjectStatusInfo: Record<
  ProjectStatus,
  { label: string; color: MuiColor }
> = {
  ACTIVE: { label: "Active", color: "success" },
  COMPLETED: { label: "Completed", color: "primary" },
  ARCHIVED: { label: "Archived", color: "default" },
};
