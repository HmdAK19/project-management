import type { Task } from "@/features/tasks/types";

export interface Column {
  id: string;
  name: string;
  order: number;
  boardId: string;
  tasks: Task[];
}
