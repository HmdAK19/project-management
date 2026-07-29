export type ActivityCategory =
  "all" | "task" | "sprint" | "team" | "project" | "other";
export interface ActivityActor {
  id: string;
  name: string;
  avatar?: string;
  color?: string;
}
export interface ActivityLog {
  id: string;
  projectId?: string;
  userId: string;
  action: string;
  details: string;
  timestamp: string;
  taskId?: string;
  taskKey?: string;
  user?: ActivityActor;
}
export interface ActivityFilters {
  query: string;
  category: ActivityCategory;
  userId: string;
}
export interface ActivityGroup {
  label: string;
  date: string;
  items: ActivityLog[];
}
