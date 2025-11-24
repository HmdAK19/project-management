import type { Project } from "./projectModel";

export type ProjectFormValues = Pick<Project, "name" | "description"> &
  Partial<Pick<Project, "status">>;
