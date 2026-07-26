import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  BookOpen,
  FilePlus2,
  FileText,
  Pencil,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  ConfirmDialog,
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import {
  DocumentContent,
  DocumentEditorDialog,
  documentTypeLabels,
} from "@features/documents/components";
import { useDocumentMutations, useDocuments } from "@features/documents/hooks";
import { filterDocuments } from "@features/documents/domain";
import {
  DOCUMENT_TYPES,
  type DocumentFilter,
  type DocumentInput,
  type DocumentType,
  type ProjectDocument,
} from "@features/documents/types";
import { useProjectAuthorization } from "@features/members/hooks";

const typeColor: Record<
  DocumentType,
  "primary" | "secondary" | "info" | "warning" | "default"
> = {
  WIKI: "primary",
  SPEC: "secondary",
  MEETING_NOTE: "info",
  DECISION: "warning",
  GENERAL: "default",
};
const dateLabel = (date: string) =>
  new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year:
      new Date(date).getFullYear() !== new Date().getFullYear()
        ? "numeric"
        : undefined,
  }).format(new Date(date));

export const DocumentsPage = () => {
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(projectId);
  const canManageDocuments = authorization.can("document.manage");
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
  const deleting = mutations.remove.isPending;
  const saving = mutations.create.isPending || mutations.update.isPending;

  if (query.isError)
    return (
      <ErrorView
        error={query.error}
        title="Could not load documents"
        action={<Button onClick={() => query.refetch()}>Try again</Button>}
      />
    );
  return (
    <Box sx={{ width: "100%", pb: 5 }}>
      <Card
        variant="outlined"
        sx={{
          mb: 2.5,
          p: { xs: 2, md: 3 },
          borderRadius: 3,
          overflow: "hidden",
          position: "relative",
          background: (theme) =>
            `linear-gradient(125deg, ${theme.palette.primary.main}12, ${theme.palette.background.paper} 52%, ${theme.palette.secondary.main}10)`,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "primary.main",
            opacity: 0.05,
            top: -90,
            right: -30,
          }}
        />
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "center" }}
          spacing={2}
          position="relative"
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                display: "grid",
                placeItems: "center",
                width: 48,
                height: 48,
                borderRadius: 2.5,
                color: "primary.main",
                bgcolor: "primary.main",
                backgroundColor:
                  "color-mix(in srgb, currentColor 12%, transparent)",
              }}
            >
              <BookOpen />
            </Box>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h4" fontWeight={900}>
                  Wiki, specs & documents
                </Typography>
                <Chip size="small" label={documents.length} />
              </Stack>
              <Typography color="text.secondary">
                A shared source of truth for your project decisions and
                knowledge.
              </Typography>
            </Box>
          </Stack>
          {canManageDocuments && (
            <Button
              variant="contained"
              size="large"
              startIcon={<FilePlus2 size={19} />}
              onClick={openCreate}
            >
              New document
            </Button>
          )}
        </Stack>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={{ p: 2 }}
        >
          <TextField
            size="small"
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search titles and content…"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value as DocumentFilter)}
            sx={{ minWidth: 190 }}
          >
            <MenuItem value="ALL">All document types</MenuItem>
            {DOCUMENT_TYPES.map((type) => (
              <MenuItem key={type} value={type}>
                {documentTypeLabels[type]}
              </MenuItem>
            ))}
          </Select>
        </Stack>
        <Divider />
        {query.isLoading ? (
          <Box
            sx={{
              p: 2,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, 1fr)",
                xl: "repeat(3, 1fr)",
              },
              gap: 2,
            }}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} variant="rounded" height={240} />
            ))}
          </Box>
        ) : visible.length ? (
          <Box
            sx={{
              p: 2,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
                xl: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            {visible.map((document) => (
              <Card
                key={document.id}
                variant="outlined"
                tabIndex={0}
                sx={{
                  p: 2.25,
                  borderRadius: 2.5,
                  minHeight: 235,
                  display: "flex",
                  flexDirection: "column",
                  transition:
                    "transform .18s ease, box-shadow .18s ease, border-color .18s ease",
                  "&:hover, &:focus-within": {
                    transform: "translateY(-2px)",
                    boxShadow: 4,
                    borderColor: "primary.light",
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="flex-start"
                  justifyContent="space-between"
                  spacing={1}
                >
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    <Chip
                      size="small"
                      color={typeColor[document.type]}
                      label={documentTypeLabels[document.type]}
                    />
                    <Chip
                      size="small"
                      variant="outlined"
                      label={
                        document.status === "DRAFT" ? "Draft" : "Published"
                      }
                    />
                  </Stack>
                  <FileText size={19} aria-hidden color="currentColor" />
                </Stack>
                <Typography
                  variant="h6"
                  fontWeight={850}
                  mt={1.5}
                  mb={0.5}
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {document.title}
                </Typography>
                <Box
                  sx={{
                    color: "text.secondary",
                    fontSize: ".9rem",
                    flex: 1,
                    maxHeight: 86,
                    overflow: "hidden",
                    maskImage:
                      "linear-gradient(to bottom, black 60%, transparent)",
                  }}
                >
                  <DocumentContent content={document.content} compact />
                </Box>
                <Divider sx={{ my: 1.5 }} />
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="caption" color="text.secondary">
                    Updated {dateLabel(document.updatedAt)}
                  </Typography>
                  {canManageDocuments && (
                    <Stack>
                      <Tooltip title="Edit">
                        <IconButton
                          size="small"
                          onClick={() => openEdit(document)}
                          aria-label={`Edit ${document.title}`}
                        >
                          <Pencil size={16} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => setDeleteTarget(document)}
                          aria-label={`Delete ${document.title}`}
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  )}
                </Stack>
              </Card>
            ))}
          </Box>
        ) : (
          <EmptyView
            size="lg"
            icon={documents.length ? <Search /> : <Sparkles />}
            title={
              documents.length
                ? "No documents match your search"
                : "Turn project knowledge into a shared resource"
            }
            description={
              documents.length
                ? "Try another phrase or clear the document type filter."
                : "Create a wiki page, product specification, meeting note, or architectural decision."
            }
            action={
              documents.length ? (
                <Button
                  onClick={() => {
                    setSearch("");
                    setFilter("ALL");
                  }}
                >
                  Clear filters
                </Button>
              ) : canManageDocuments ? (
                <Button
                  variant="contained"
                  startIcon={<FileText size={18} />}
                  onClick={openCreate}
                >
                  Create your first document
                </Button>
              ) : undefined
            }
          />
        )}
        <InfiniteScrollTrigger
          hasNextPage={query.hasNextPage}
          isFetchingNextPage={query.isFetchingNextPage}
          onLoadMore={() => void query.fetchNextPage()}
          label="Load more documents"
        />
      </Card>
      {canManageDocuments && (
        <>
          <DocumentEditorDialog
            open={editorOpen}
            projectId={projectId}
            document={selected}
            busy={saving}
            onClose={() => setEditorOpen(false)}
            onSubmit={submit}
          />
          <ConfirmDialog
            open={Boolean(deleteTarget)}
            title="Delete document"
            message={`Delete “${deleteTarget?.title ?? ""}”? This action cannot be undone.`}
            confirmText="Delete document"
            cancelText="Cancel"
            confirmColor="error"
            loading={deleting}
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
