export const DOCUMENT_TYPES = ["WIKI", "SPEC", "MEETING_NOTE", "DECISION", "GENERAL"] as const;
export type DocumentType = (typeof DOCUMENT_TYPES)[number];
export type DocumentStatus = "DRAFT" | "PUBLISHED";

export interface ProjectDocument {
  id: string;
  projectId: string;
  title: string;
  content: string;
  slug: string;
  type: DocumentType;
  status: DocumentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentInput {
  projectId: string;
  title: string;
  content: string;
  type: DocumentType;
  status: DocumentStatus;
}
