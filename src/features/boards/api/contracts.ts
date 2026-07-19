export interface BoardApiUser {
  id: string;
  name: string;
}

export interface BoardApiTask {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority: string;
  boardId?: string | null;
  columnId?: string | null;
  order?: number;
  projectId: string;
  assigneeId?: string | null;
  assignee?: BoardApiUser | null;
  sprintId?: string | null;
  sprint?: { id: string; name: string; status: string } | null;
  dueDate?: string | null;
  labels?: string | string[];
  createdAt: string;
  updatedAt: string;
}

export interface BoardApiColumn {
  id: string;
  boardId: string;
  name: string;
  status: string;
  order: number;
}

export interface BoardApiResponse {
  id: string;
  name: string;
  description?: string | null;
  isFavorite?: boolean;
  projectId: string;
  columns: BoardApiColumn[];
  tasks: BoardApiTask[];
  createdAt: string;
  updatedAt: string;
}
