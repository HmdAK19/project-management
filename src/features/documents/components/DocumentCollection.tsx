import { Box, Button, Skeleton } from "@mui/material";
import { FileText, Search, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import {
  EmptyView,
  InfiniteScrollTrigger,
  VirtualGrid,
} from "@shared/components";

import type { ProjectDocument } from "../types";
import { DocumentCard } from "./DocumentCard";
import { componentStyles } from "./DocumentCollection.styles";

interface DocumentCollectionProps {
  canManage: boolean;
  documents: ProjectDocument[];
  isLoading: boolean;
  totalCount: number;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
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
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onClearFilters,
  onCreate,
  onDelete,
  onEdit,
}: DocumentCollectionProps) => {
  const { t } = useTranslation(NAMESPACES.documents);
  const DocumentSkeletons = ({ count }: { count: number }) =>
    Array.from({ length: count }, (_, index) => (
      <Skeleton key={index} variant="rounded" height={240} />
    ));

  if (documents.length)
    return (
      <Box sx={componentStyles.collection}>
        <VirtualGrid
          data={documents}
          columns={{ xs: 1, md: 2, xl: 3 }}
          skeletons={DocumentSkeletons}
          isLoading={isLoading}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          loadMore={onLoadMore}
          getItemKey={(document) => document.id}
          ariaLabel={t("title")}
          renderItem={(document) => (
            <DocumentCard
              document={document}
              canManage={canManage}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          )}
        />
      </Box>
    );
  if (isLoading)
    return (
      <Box sx={componentStyles.collection}>
        <VirtualGrid
          data={documents}
          columns={{ xs: 1, md: 2, xl: 3 }}
          skeletons={DocumentSkeletons}
          isLoading
          renderItem={() => null}
        />
      </Box>
    );
  const filtered = totalCount > 0;
  return (
    <>
      <EmptyView
        size="lg"
        icon={filtered ? <Search /> : <Sparkles />}
        title={filtered ? t("empty.filteredTitle") : t("empty.title")}
        description={
          filtered ? t("empty.filteredDescription") : t("empty.description")
        }
        action={
          filtered ? (
            <Button onClick={onClearFilters}>{t("empty.clear")}</Button>
          ) : canManage ? (
            <Button
              variant="contained"
              startIcon={<FileText size={18} />}
              onClick={onCreate}
            >
              {t("empty.createFirst")}
            </Button>
          ) : undefined
        }
      />
      <InfiniteScrollTrigger
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onLoadMore={onLoadMore}
        label={t("loadMore")}
      />
    </>
  );
};
