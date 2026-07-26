import { useState } from "react";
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

const COLORS = ["#635BFF", "#0F9D8A", "#F97316", "#E5484D", "#2563EB", "#8B5CF6"];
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
      update.mutate({ data: { id: project.id, data }, options: { onSuccess: onClose } });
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
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: 4 } }}>
      <DialogTitle sx={{ fontWeight: 800 }}>
        {project ? "ویرایش پروژه" : "ساخت پروژه جدید"}
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          سازنده‌ی پروژه به‌صورت خودکار مالک آن می‌شود. انتقال مالکیت از بخش اعضا انجام می‌شود.
        </Typography>
        <Stack spacing={2.25}>
          <TextField
            autoFocus
            required
            label="نام پروژه"
            value={form.name}
            onChange={(event) => set("name", event.target.value)}
            fullWidth
          />
          <TextField
            required
            label="کلید پروژه"
            value={form.key}
            onChange={(event) =>
              set("key", event.target.value.toUpperCase().replace(/\s/g, ""))
            }
            helperText="مثال: WEB یا MOBILE"
            inputProps={{ maxLength: 10 }}
            fullWidth
          />
          <TextField
            label="دسته‌بندی"
            value={form.category}
            onChange={(event) => set("category", event.target.value)}
            placeholder="مثلاً محصول، بازاریابی یا طراحی"
            fullWidth
          />
          <TextField
            label="توضیح کوتاه"
            value={form.description || ""}
            onChange={(event) => set("description", event.target.value)}
            multiline
            minRows={2}
            fullWidth
          />
          <Box>
            <Typography variant="body2" fontWeight={700} sx={{ mb: 1 }}>رنگ پروژه</Typography>
            <Stack direction="row" spacing={1}>
              {COLORS.map((color) => (
                <Tooltip title={color} key={color}>
                  <IconButton
                    aria-label={`انتخاب رنگ ${color}`}
                    onClick={() => set("rgb", color)}
                    sx={{
                      width: 30,
                      height: 30,
                      bgcolor: color,
                      border: form.rgb === color ? 3 : 0,
                      borderColor: "background.paper",
                      outline: form.rgb === color ? `2px solid ${color}` : "none",
                      "&:hover": { bgcolor: color, transform: "scale(1.08)" },
                    }}
                  />
                </Tooltip>
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2.5, pt: 1 }}>
        <Button onClick={onClose}>انصراف</Button>
        <Button
          variant="contained"
          onClick={submit}
          disabled={saving || !form.name.trim() || !form.key.trim()}
        >
          {saving ? "در حال ذخیره…" : project ? "ذخیره تغییرات" : "ساخت پروژه"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
