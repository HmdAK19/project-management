import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import { useCreateProject, useUpdateProject } from "@features/projects/hooks";
import type { Project, ProjectFormValues } from "@features/projects/types";
import { componentStyles } from "./ProjectForm.styles";

const COLORS = [
  "#635BFF",
  "#0F9D8A",
  "#F97316",
  "#E5484D",
  "#2563EB",
  "#8B5CF6",
];
const emptyForm: ProjectFormValues = {
  name: "",
  key: "",
  category: "",
  description: "",
  rgb: COLORS[0],
  leadId: "",
};

interface Props {
  project?: Project;
  onClose: () => void;
  onCreated?: (project: Project) => void;
}

export const ProjectForm = ({ project, onClose, onCreated }: Props) => {
  const { t } = useTranslation(NAMESPACES.project);
  const [form, setForm] = useState<ProjectFormValues>(
    project
      ? {
          name: project.name,
          key: project.key,
          category: project.category || "",
          description: project.description || "",
          rgb: project.rgb || COLORS[0],
          leadId: project.leadId || "",
        }
      : emptyForm,
  );
  const create = useCreateProject();
  const update = useUpdateProject();
  const saving = create.isPending || update.isPending;
  const set = (field: keyof ProjectFormValues, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const submit = () => {
    if (!form.name.trim() || !form.key.trim()) return;
    const data = {
      ...form,
      name: form.name.trim(),
      key: form.key.trim().toUpperCase(),
      // Ownership is controlled by the membership workflow, not this form.
      leadId: project?.leadId,
    };
    if (project) {
      update.mutate({
        data: { id: project.id, data },
        options: { onSuccess: onClose },
      });
      return;
    }
    create.mutate({
      data,
      options: {
        onSuccess: (createdProject) => {
          onClose();
          onCreated?.(createdProject);
        },
      },
    });
  };

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 4 } }}
    >
      <DialogTitle sx={componentStyles.root}>
        {project ? t("form.edit") : t("form.create")}
      </DialogTitle>
      <DialogContent>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={componentStyles.edit}
        >
          {t("form.ownershipHint")}
        </Typography>
        <Stack spacing={2.25}>
          <TextField
            autoFocus
            required
            label={t("form.name")}
            value={form.name}
            onChange={(event) => set("name", event.target.value)}
            fullWidth
          />
          <TextField
            required
            label={t("form.key")}
            value={form.key}
            onChange={(event) =>
              set("key", event.target.value.toUpperCase().replace(/\s/g, ""))
            }
            helperText={t("form.keyHint")}
            inputProps={{ maxLength: 10 }}
            fullWidth
          />
          <TextField
            label={t("form.category")}
            value={form.category}
            onChange={(event) => set("category", event.target.value)}
            placeholder={t("form.categoryPlaceholder")}
            fullWidth
          />
          <TextField
            label={t("form.description")}
            value={form.description || ""}
            onChange={(event) => set("description", event.target.value)}
            multiline
            minRows={2}
            fullWidth
          />
          <Box>
            <Typography
              variant="body2"
              fontWeight={700}
              sx={componentStyles.color}
            >
              {t("form.color")}
            </Typography>
            <Stack direction="row" spacing={1}>
              {COLORS.map((color) => (
                <Tooltip title={color} key={color}>
                  <IconButton
                    aria-label={t("form.colorAria", { color })}
                    onClick={() => set("rgb", color)}
                    sx={{
                      width: 30,
                      height: 30,
                      bgcolor: color,
                      border: form.rgb === color ? 3 : 0,
                      borderColor: "background.paper",
                      outline:
                        form.rgb === color ? `2px solid ${color}` : "none",
                      "&:hover": { bgcolor: color, transform: "scale(1.08)" },
                    }}
                  />
                </Tooltip>
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={componentStyles.dialogActions}>
        <Button onClick={onClose}>{t("form.cancel")}</Button>
        <Button
          variant="contained"
          onClick={submit}
          disabled={saving || !form.name.trim() || !form.key.trim()}
        >
          {saving
            ? t("form.saving")
            : project
              ? t("form.save")
              : t("form.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
