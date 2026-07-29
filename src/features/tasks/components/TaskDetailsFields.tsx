import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { MemberSelect } from "@features/members";
import type { Sprint } from "@features/sprints";
import type { CreateTaskRequest, TaskPriority } from "@features/tasks/types";
import { PersianDatePicker } from "@shared/components";
import { componentStyles } from "./TaskDetailsFields.styles";

interface Props {
  formData: Partial<CreateTaskRequest>;
  projectId: string;
  sprints: Sprint[];
  onChange: (formData: Partial<CreateTaskRequest>) => void;
}
const priorityOptions: TaskPriority[] = ["low", "medium", "high", "urgent"];
export const TaskDetailsFields = ({
  formData,
  projectId,
  sprints,
  onChange,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.tasks);
  return (
    <>
      <TextField
        label={t("dialog.title")}
        value={formData.title}
        onChange={(event) =>
          onChange({ ...formData, title: event.target.value })
        }
        fullWidth
        required
        autoFocus
        placeholder={t("dialog.titlePlaceholder")}
      />
      <TextField
        label={t("dialog.description")}
        value={formData.description}
        onChange={(event) =>
          onChange({ ...formData, description: event.target.value })
        }
        fullWidth
        multiline
        rows={4}
        placeholder={t("dialog.descriptionPlaceholder")}
      />
      <MemberSelect
        projectId={projectId}
        value={formData.assigneeId}
        onChange={(assigneeId) => onChange({ ...formData, assigneeId })}
      />
      <FormControl fullWidth>
        <InputLabel>{t("dialog.priority")}</InputLabel>
        <Select
          value={formData.priority}
          onChange={(event) =>
            onChange({
              ...formData,
              priority: event.target.value as TaskPriority,
            })
          }
          label={t("dialog.priority")}
        >
          {priorityOptions.map((priority) => (
            <MenuItem key={priority} value={priority}>
              <Box sx={componentStyles.priorityOption}>
                <Box sx={componentStyles[`${priority}Marker`]} />
                {t(`priority.${priority}`)}
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <PersianDatePicker
        label={t("dialog.dueDate")}
        value={formData.dueDate}
        onChange={(dueDate) =>
          onChange({ ...formData, dueDate: dueDate || undefined })
        }
      />
      <FormControl fullWidth>
        <InputLabel>{t("dialog.planning")}</InputLabel>
        <Select
          value={formData.sprintId ?? ""}
          onChange={(event) =>
            onChange({ ...formData, sprintId: event.target.value || undefined })
          }
          label={t("dialog.planning")}
        >
          <MenuItem value="">{t("dialog.noSprint")}</MenuItem>
          {sprints
            .filter((sprint) => sprint.status !== "completed")
            .map((sprint) => (
              <MenuItem key={sprint.id} value={sprint.id}>
                {sprint.name} · {t(`status.${sprint.status}`)}
              </MenuItem>
            ))}
        </Select>
      </FormControl>
    </>
  );
};
