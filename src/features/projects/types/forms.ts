import type { Project } from "./project";

export type ProjectFormValues = Pick<
  Project,
  "name" | "key" | "category" | "description" | "rgb" | "leadId"
>;
