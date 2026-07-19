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
  MenuItem,
} from "@mui/material";
import {
  useCreateProject,
  useUpdateProject,
} from "@features/projects/hooks";
import type { Project } from "../types";
import { useAvailableUsers } from "@features/members/hooks";

type ProjectPayload = Pick<
  Project,
  "name" | "key" | "category" | "description" | "rgb" | "leadId"
>;

const COLORS = [
  "#635BFF",
  "#0F9D8A",
  "#F97316",
  "#E5484D",
  "#2563EB",
  "#8B5CF6",
];
const emptyForm: ProjectPayload = {
  name: "",
  key: "",
  category: "",
  description: "",
  rgb: COLORS[0],
  leadId: "",
};

export const ProjectForm = ({
  project,
  onClose,
}: {
  project?: Project;
  onClose: () => void;
}) => {
  const [form, setForm] = useState<ProjectPayload>(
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
  const usersQuery = useAvailableUsers();
  const update = useUpdateProject();
  const saving = create.isPending || update.isPending;
  const set = (field: keyof ProjectPayload, value: string) =>
    setForm((old) => ({ ...old, [field]: value }));
  const submit = () => {
    if (!form.name.trim() || !form.key.trim()) return;
    const payload = {
      ...form,
      name: form.name.trim(),
      key: form.key.trim().toUpperCase(),
    };
    const mutation = project
      ? update.mutate(
          { data: { id: project.id, data: payload }, options: { onSuccess: onClose } },
        )
      : create.mutate({ data: payload, options: { onSuccess: onClose } });
    return mutation;
  };
  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 4 } }}
    >
      <DialogTitle sx={{ fontWeight: 800 }}>
        {project ? "ویرایش پروژه" : "پروژهٔ جدید بسازید"}
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          یک نام واضح انتخاب کنید؛ کلید پروژه در کارت‌ها و بردها نمایش داده
          می‌شود.
        </Typography>
        <Stack spacing={2.25}>
          <TextField
            autoFocus
            required
            label="نام پروژه"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            fullWidth
          />
          <TextField select required label="Project lead" value={form.leadId ?? ""} onChange={(event) => set("leadId", event.target.value)} helperText="The lead is automatically added as a project administrator.">
            {(usersQuery.data ?? []).map((user) => <MenuItem key={user.id} value={user.id}>{user.name} — {user.email}</MenuItem>)}
          </TextField>
          <TextField
            required
            label="کلید پروژه"
            value={form.key}
            onChange={(e) =>
              set("key", e.target.value.toUpperCase().replace(/\s/g, ""))
            }
            helperText="مثال: WEB یا MOBILE"
            inputProps={{ maxLength: 10 }}
            fullWidth
          />
          <TextField
            label="دسته‌بندی"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            placeholder="مثلاً محصول، بازاریابی یا طراحی"
            fullWidth
          />
          <TextField
            label="توضیح کوتاه"
            value={form.description || ""}
            onChange={(e) => set("description", e.target.value)}
            multiline
            minRows={2}
            fullWidth
          />
          <Box>
            <Typography variant="body2" fontWeight={700} sx={{ mb: 1 }}>
              رنگ پروژه
            </Typography>
            <Stack direction="row" spacing={1}>
              {COLORS.map((color) => (
                <Tooltip title={color} key={color}>
                  <IconButton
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
      <DialogActions sx={{ p: 2.5, pt: 1 }}>
        <Button onClick={onClose}>انصراف</Button>
        <Button
          variant="contained"
          onClick={submit}
          disabled={saving || !form.name.trim() || !form.key.trim() || !form.leadId}
        >
          {saving ? "در حال ذخیره…" : project ? "ذخیرهٔ تغییرات" : "ساخت پروژه"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
