import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { FilePenLine, Save } from "lucide-react";
import { DocumentContent } from "./DocumentContent";
import { componentStyles } from "./DocumentEditorDialog.styles";
import {
  DOCUMENT_TYPES,
  type DocumentInput,
  type DocumentStatus,
  type DocumentType,
  type ProjectDocument,
} from "@features/documents/types";

const templates: Partial<Record<DocumentType, string>> = {
  SPEC: "## Problem\n\nDescribe the problem and its impact.\n\n## Scope\n\n- In scope\n- Out of scope\n\n## Acceptance criteria\n\n- [ ] Expected outcome",
  MEETING_NOTE:
    "## Participants\n\n## Agenda\n\n## Notes\n\n## Action items\n\n- [ ] Owner — action",
  DECISION:
    "## Context\n\n## Decision\n\n## Consequences\n\n## Alternatives considered",
};

interface Props {
  open: boolean;
  projectId: string;
  document?: ProjectDocument | null;
  busy?: boolean;
  onClose: () => void;
  onSubmit: (input: DocumentInput) => void;
}

export const DocumentEditorDialog = ({
  open,
  projectId,
  document,
  busy,
  onClose,
  onSubmit,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.documents);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<DocumentType>("WIKI");
  const [status, setStatus] = useState<DocumentStatus>("PUBLISHED");
  const [tab, setTab] = useState(0);
  useEffect(() => {
    if (!open) return;
    setTitle(document?.title ?? "");
    setContent(document?.content ?? "");
    setType(document?.type ?? "WIKI");
    setStatus(document?.status ?? "PUBLISHED");
    setTab(0);
  }, [document, open]);
  const changeType = (next: DocumentType) => {
    setType(next);
    if (!document && !content.trim() && templates[next])
      setContent(templates[next] ?? "");
  };
  const valid = title.trim().length >= 3;
  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{ sx: { borderRadius: 3, minHeight: { md: 650 } } }}
    >
      <DialogTitle>
        <Stack direction="row" spacing={1.25} alignItems="center">
          <FilePenLine size={22} />
          <Box>
            <Typography fontWeight={850}>
              {document ? t("editor.edit") : t("editor.create")}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Keep the knowledge close to the work.
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>
      <DialogContent dividers sx={componentStyles.root}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={componentStyles.titleGroup}
        >
          <TextField
            autoFocus
            fullWidth
            label={t("editor.title")}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={Boolean(title && !valid)}
            helperText={
              title && !valid ? t("editor.titleInvalid") : t("editor.titleHint")
            }
          />
          <FormControl sx={componentStyles.titleInvalidControl}>
            <InputLabel>{t("editor.type")}</InputLabel>
            <Select
              label={t("editor.type")}
              value={type}
              onChange={(e) => changeType(e.target.value as DocumentType)}
            >
              {DOCUMENT_TYPES.map((item) => (
                <MenuItem key={item} value={item}>
                  {t(`types.${item}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={componentStyles.statusControl}>
            <InputLabel>{t("editor.status")}</InputLabel>
            <Select
              label={t("editor.status")}
              value={status}
              onChange={(e) => setStatus(e.target.value as DocumentStatus)}
            >
              <MenuItem value="DRAFT">{t("status.draft")}</MenuItem>
              <MenuItem value="PUBLISHED">{t("status.published")}</MenuItem>
            </Select>
          </FormControl>
        </Stack>
        <Tabs
          value={tab}
          onChange={(_, value: number) => setTab(value)}
          sx={componentStyles.tabs}
        >
          <Tab label={t("editor.write")} />
          <Tab label={t("editor.preview")} />
        </Tabs>
        {tab === 0 ? (
          <Box sx={componentStyles.titleGroup}>
            <TextField
              fullWidth
              multiline
              minRows={15}
              maxRows={22}
              placeholder={t("editor.contentPlaceholder")}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              inputProps={{
                style: {
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  lineHeight: 1.7,
                },
              }}
            />
            <Stack direction="row" justifyContent="space-between" mt={1}>
              <Typography variant="caption" color="text.secondary">
                # Heading · **bold** · `code` · - list · &gt; quote
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {t("editor.characters", { count: content.length })}
              </Typography>
            </Stack>
          </Box>
        ) : (
          <Box sx={componentStyles.documentEditorDialogSection}>
            <Stack direction="row" spacing={1} mb={2}>
              <Chip size="small" label={t(`types.${type}`)} />
              <Chip
                size="small"
                variant="outlined"
                label={
                  status === "DRAFT" ? t("status.draft") : t("status.published")
                }
              />
            </Stack>
            <Typography variant="h4" fontWeight={900} mb={2}>
              {title || t("editor.untitled")}
            </Typography>
            <DocumentContent content={content} />
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={componentStyles.titleGroup}>
        <Button onClick={onClose} disabled={busy}>
          Cancel
        </Button>
        <Button
          variant="contained"
          startIcon={<Save size={17} />}
          disabled={!valid || busy}
          loading={busy}
          onClick={() =>
            onSubmit({ projectId, title: title.trim(), content, type, status })
          }
        >
          {document ? t("editor.save") : t("editor.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
