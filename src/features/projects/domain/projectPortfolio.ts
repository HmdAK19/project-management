import type { Project } from "../types";

export type ProjectSort = "name" | "updated" | "workload" | "team";

export interface ProjectPortfolioMetrics {
  members: number;
  open: number;
  unassigned: number;
}

export const filterAndSortProjects = (
  projects: Project[],
  query: string,
  category: string,
  sort: ProjectSort,
) => {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return projects
    .filter((project) =>
      `${project.name} ${project.key} ${project.category}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    )
    .filter(
      (project) => category === "all" || project.category === category,
    )
    .sort((left, right) => {
      if (sort === "name") return left.name.localeCompare(right.name);
      if (sort === "workload") {
        return (right.stats?.openTasks ?? 0) - (left.stats?.openTasks ?? 0);
      }
      if (sort === "team") {
        return (right.members?.length ?? 0) - (left.members?.length ?? 0);
      }
      return (right.updatedAt ?? "").localeCompare(left.updatedAt ?? "");
    });
};

export const getProjectCategories = (projects: Project[]) =>
  Array.from(
    new Set(projects.map((project) => project.category).filter(Boolean)),
  ).sort();

export const getProjectPortfolioMetrics = (
  projects: Project[],
): ProjectPortfolioMetrics => ({
  members: new Set(
    projects.flatMap(
      (project) => project.members?.map((member) => member.userId) ?? [],
    ),
  ).size,
  open: projects.reduce(
    (sum, project) => sum + (project.stats?.openTasks ?? 0),
    0,
  ),
  unassigned: projects.reduce(
    (sum, project) => sum + (project.stats?.unassignedTasks ?? 0),
    0,
  ),
});

export const getProjectProgress = (project: Project) => {
  const total = project.stats?.totalTasks ?? 0;
  const open = project.stats?.openTasks ?? 0;
  const completed = Math.max(0, total - open);

  return total ? Math.round((completed / total) * 100) : 0;
};
