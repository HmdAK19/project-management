export interface MoveTaskToSprintVariables {
  taskId: string;
  sprintId?: string;
}

export interface BulkMoveTasksToSprintVariables {
  taskIds: string[];
  sprintId?: string;
}

export interface BacklogTasksOptions {
  loadAll?: boolean;
}
