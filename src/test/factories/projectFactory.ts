import type { Project } from "@features/projects/types";

export const createProjectFixture = (
  overrides: Partial<Project> = {},
): Project => {
  const id = overrides.id ?? crypto.randomUUID();

  return {
    id,
    name: `Project ${id}`,
    key: `P-${id.slice(0, 4)}`,
    category: "software",
    rgb: "37, 99, 235",
    ...overrides,
  };
};
