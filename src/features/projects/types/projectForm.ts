import type { Project } from ".";

export type FormMode = "create" | "edit";

export type ProjectFormValues = Pick<Project, "name" | "description"> &
  Partial<Pick<Project, "status">>;
