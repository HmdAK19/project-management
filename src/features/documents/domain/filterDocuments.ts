import type { DocumentType, ProjectDocument } from "../types";

export type DocumentFilter = "ALL" | DocumentType;

export const filterDocuments = (
  documents: ProjectDocument[],
  filter: DocumentFilter,
  query: string,
) => {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return documents.filter(
    (document) =>
      (filter === "ALL" || document.type === filter) &&
      (!normalizedQuery ||
        `${document.title} ${document.content}`
          .toLocaleLowerCase()
          .includes(normalizedQuery)),
  );
};
