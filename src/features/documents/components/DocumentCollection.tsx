import { Box, Button, Skeleton } from "@mui/material";
import { FileText, Search, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { ProjectDocument } from "@features/documents/types";
import { EmptyView } from "@shared/components";

import { DocumentCard } from "./DocumentCard";
import { componentStyles } from "./DocumentCollection.styles";

interface DocumentCollectionProps {
  canManage: boolean;
  documents: ProjectDocument[];
  isLoading: boolean;
  totalCount: number;
  onClearFilters: () => void;
  onCreate: () => void;
  onDelete: (document: ProjectDocument) => void;
  onEdit: (document: ProjectDocument) => void;
}

export const DocumentCollection = ({
  canManage,
  documents,
  isLoading,
  totalCount,
  onClearFilters,
  onCreate,
  onDelete,
  onEdit,
}: DocumentCollectionProps) => {
  const { t } = useTranslation(NAMESPACES.documents);
  if (isLoading)
    return (
      <Box sx={componentStyles.grid}>
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} variant="rounded" height={240} />
        ))}
      </Box>
    );
  if (documents.length)
    return (
      <Box sx={componentStyles.grid}>
        {documents.map((document) => (
          <DocumentCard
            key={document.id}
            document={document}
            canManage={canManage}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </Box>
    );
  const filtered = totalCount > 0;
  return (
    <EmptyView
      size="lg"
      icon={filtered ? <Search /> : <Sparkles />}
      title={filtered ? t("empty.filteredTitle") : t("empty.title")}
      description={
        filtered ? t("empty.filteredDescription") : t("empty.description")
      }
      action={
        filtered ? (
          <Button onClick={onClearFilters}>Clear filters</Button>
        ) : canManage ? (
          <Button
            variant="contained"
            startIcon={<FileText size={18} />}
            onClick={onCreate}
          >
            Create your first document
          </Button>
        ) : undefined
      }
    />
  );
};
