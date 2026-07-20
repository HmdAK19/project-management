import type { DocumentType } from "@features/documents/types";

export const documentTypeLabels: Record<DocumentType, string> = {
  WIKI: "Wiki",
  SPEC: "Specification",
  MEETING_NOTE: "Meeting note",
  DECISION: "Decision / ADR",
  GENERAL: "General",
};
