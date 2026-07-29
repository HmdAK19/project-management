import {
  Box,
  Card,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { FileText, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type { DocumentType, ProjectDocument } from "@features/documents/types";
import { formatPersianDate } from "@shared/utils/date";
import { DocumentContent } from "./DocumentContent";
import { documentTypeLabels } from "./documentPresentation";
import { componentStyles } from "./DocumentCard.styles";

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
interface DocumentCardProps {
  canManage: boolean;
  document: ProjectDocument;
  onDelete: (document: ProjectDocument) => void;
  onEdit: (document: ProjectDocument) => void;
}
export const DocumentCard = ({
  canManage,
  document,
  onDelete,
  onEdit,
}: DocumentCardProps) => {
  const { t } = useTranslation(NAMESPACES.documents);
  return (
    <Card variant="outlined" tabIndex={0} sx={componentStyles.root}>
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
              document.status === "DRAFT"
                ? t("status.draft")
                : t("status.published")
            }
          />
        </Stack>
        <FileText size={19} aria-hidden />
      </Stack>
      <Typography variant="h6" fontWeight={850} sx={componentStyles.title}>
        {document.title}
      </Typography>
      <Box sx={componentStyles.preview}>
        <DocumentContent content={document.content} compact />
      </Box>
      <Divider sx={componentStyles.divider} />
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="caption" color="text.secondary">
          Updated {formatPersianDate(document.updatedAt)}
        </Typography>
        {canManage && (
          <Stack>
            <Tooltip title={t("actions.edit")}>
              <IconButton
                size="small"
                onClick={() => onEdit(document)}
                aria-label={`${t("actions.edit")} ${document.title}`}
              >
                <Pencil size={16} />
              </IconButton>
            </Tooltip>
            <Tooltip title={t("actions.delete")}>
              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete(document)}
                aria-label={`${t("actions.delete")} ${document.title}`}
              >
                <Trash2 size={16} />
              </IconButton>
            </Tooltip>
          </Stack>
        )}
      </Stack>
    </Card>
  );
};
