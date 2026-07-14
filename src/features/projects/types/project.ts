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
};
