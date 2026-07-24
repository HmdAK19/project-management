export type ProjectSort = "name" | "updated" | "workload" | "team";

export interface ProjectPortfolioMetrics {
  members: number;
  open: number;
  unassigned: number;
}
