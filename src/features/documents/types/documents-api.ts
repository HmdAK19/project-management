import type {
  DocumentStatus,
  DocumentType,
} from "./document";

export interface DocumentInput {
  projectId: string;
  title: string;
  content: string;
  type: DocumentType;
  status: DocumentStatus;
}
