// Task Types
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "todo" | "in_progress" | "review" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  columnId: string;
  boardId: string;
  projectId: string;
  assigneeId?: string;
  assigneeName?: string;
  dueDate?: string;
  labels?: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  priority?: TaskPriority;
  columnId: string;
  boardId: string;
  projectId: string;
  assigneeId?: string;
  dueDate?: string;
  labels?: string[];
}

export interface UpdateTaskRequest extends Partial<CreateTaskRequest> {
  id: string;
}

export interface MoveTaskRequest {
  taskId: string;
  sourceColumnId: string;
  destinationColumnId: string;
  order: number;
}

// Column Types
export interface Column {
  id: string;
  title: string;
  boardId: string;
  projectId: string;
  color?: string;
  order: number;
  tasks: Task[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateColumnRequest {
  title: string;
  boardId: string;
  projectId: string;
  color?: string;
}

export interface UpdateColumnRequest extends Partial<CreateColumnRequest> {
  id: string;
}

export interface MoveColumnRequest {
  columnId: string;
  boardId: string;
  order: number;
}

// Board Types
export type BoardType = "kanban" | "scrum" | "backlog";

export interface Board {
  id: string;
  title: string;
  description?: string;
  type: BoardType;
  projectId: string;
  columns: Column[];
  isFavorite: boolean;
  backgroundColor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBoardRequest {
  title: string;
  description?: string;
  type?: BoardType;
  projectId: string;
  backgroundColor?: string;
}

export interface UpdateBoardRequest extends Partial<CreateBoardRequest> {
  id: string;
}

// Drag and Drop Types
export interface DragTaskPayload {
  taskId: string;
  sourceColumnId: string;
  destinationColumnId: string;
  sourceIndex: number;
  destinationIndex: number;
}

export interface DragColumnPayload {
  columnId: string;
  sourceIndex: number;
  destinationIndex: number;
}

// API Response Types
export interface BoardListResponse {
  boards: Board[];
  total: number;
}

export interface ColumnListResponse {
  columns: Column[];
  total: number;
}

export interface TaskListResponse {
  tasks: Task[];
  total: number;
}
