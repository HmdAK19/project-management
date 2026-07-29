export type Project = {
  id: string;
  name: string;
  key: string;
  category: string;
  description?: string | null;
  rgb: string;
  leadId?: string | null;
  createdAt?: string;
  updatedAt?: string;
  boards?: Array<{ id: string; name: string }>;
  lead?: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    color?: string;
  };
  members?: Array<{
    id: string;
    userId: string;
    role: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
    user: {
      id: string;
      name: string;
      email: string;
      avatar?: string;
      color?: string;
    };
  }>;
  stats?: { totalTasks: number; openTasks: number; unassignedTasks: number };
};
