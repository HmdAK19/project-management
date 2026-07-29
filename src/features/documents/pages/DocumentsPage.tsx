import { useMemo, useState } from "react";

import { Box, Button, Card, Divider } from "@mui/material";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { DocumentCollection } from "@features/documents/components";
import { DocumentEditorDialog } from "@features/documents/components";
import { DocumentFilters } from "@features/documents/components";
import { DocumentLibraryHeader } from "@features/documents/components";
import { filterDocuments } from "@features/documents/domain";
import { useDocumentMutations, useDocuments } from "@features/documents/hooks";
import type {
  DocumentFilter,
  DocumentInput,
  ProjectDocument,
} from "@features/documents/types";
import { useProjectAuthorization } from "@features/members";
import {
  ConfirmDialog,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { componentStyles } from "./DocumentsPage.styles";

export const DocumentsPage = () => {
  const { t } = useTranslation(NAMESPACES.documents);
  const { projectId = "" } = useParams<{ projectId: string }>();
  const canManage = useProjectAuthorization(projectId).can("document.manage");
  const query = useDocuments(projectId);
  const mutations = useDocumentMutations(projectId);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<DocumentFilter>("ALL");
  const [selected, setSelected] = useState<ProjectDocument | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectDocument | null>(
    null,
  );
  const documents = useMemo(
    () => query.data?.pages.flatMap((page) => page.data) ?? [],
    [query.data],
  );
  const visible = useMemo(
    () => filterDocuments(documents, filter, search),
    [documents, filter, search],
  );
  const openCreate = () => {
    setSelected(null);
    setEditorOpen(true);
  };
  const openEdit = (document: ProjectDocument) => {
    setSelected(document);
    setEditorOpen(true);
  };
  const submit = (input: DocumentInput) => {
    const options = { onSuccess: () => setEditorOpen(false) };
    if (selected) mutations.update.mutate({ id: selected.id, input }, options);
    else mutations.create.mutate(input, options);
  };

  if (query.isError)
    return (
      <ErrorView
        error={query.error}
        title={t("loadError")}
        action={<Button onClick={() => query.refetch()}>{t("retry")}</Button>}
      />
    );

  return (
    <Box sx={componentStyles.root}>
      <DocumentLibraryHeader
        count={documents.length}
        canCreate={canManage}
        onCreate={openCreate}
      />
      <Card variant="outlined" sx={componentStyles.libraryPanel}>
        <DocumentFilters
          search={search}
          filter={filter}
          onSearchChange={setSearch}
          onFilterChange={setFilter}
        />
        <Divider />
        <DocumentCollection
          documents={visible}
          totalCount={documents.length}
          isLoading={query.isLoading}
          canManage={canManage}
          onCreate={openCreate}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
          onClearFilters={() => {
            setSearch("");
            setFilter("ALL");
          }}
        />
        <InfiniteScrollTrigger
          hasNextPage={query.hasNextPage}
          isFetchingNextPage={query.isFetchingNextPage}
          onLoadMore={() => void query.fetchNextPage()}
          label={t("loadMore")}
        />
      </Card>
      {canManage && (
        <>
          <DocumentEditorDialog
            open={editorOpen}
            projectId={projectId}
            document={selected}
            busy={mutations.create.isPending || mutations.update.isPending}
            onClose={() => setEditorOpen(false)}
            onSubmit={submit}
          />
          <ConfirmDialog
            open={Boolean(deleteTarget)}
            title={t("deleteDialog.title")}
            message={`Delete “${deleteTarget?.title ?? ""}”? This action cannot be undone.`}
            confirmText={t("deleteDialog.confirm")}
            cancelText={t("deleteDialog.cancel")}
            confirmColor="error"
            loading={mutations.remove.isPending}
            onClose={() => setDeleteTarget(null)}
            onConfirm={() =>
              deleteTarget &&
              mutations.remove.mutate(deleteTarget.id, {
                onSuccess: () => setDeleteTarget(null),
              })
            }
          />
        </>
      )}
    </Box>
  );
};
