import type { SUPPORTED_LANGUAGES } from "@shared/constants/language";

export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export type Direction = "rtl" | "ltr";
export type Mode = "light" | "dark";

type ProjectStatus = "ACTIVE" | "ARCHIVED";

export type Project = {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  owner: User;
  ownerId: number;
  createdAt: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  // tasks: Task[];
  projects: Project[];
  createdAt: string;
};
