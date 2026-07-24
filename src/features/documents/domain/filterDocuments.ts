import type {
  DocumentFilter,
  ProjectDocument,
} from "../types";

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
