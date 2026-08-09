import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Inbox, Plus, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { SprintTask } from "@features/tasks";

import { componentStyles } from "./SprintTaskToolbar.styles";

interface Props {
  backlogTaskId: string;
  backlogTasks: SprintTask[];
  busy: boolean;
  readOnly: boolean;
  search: string;
  onAddBacklogTask: () => void;
  onBacklogTaskChange: (taskId: string) => void;
  onCreate: () => void;
  onSearchChange: (search: string) => void;
}
export const SprintTaskToolbar = ({
  backlogTaskId,
  backlogTasks,
  busy,
  readOnly,
  search,
  onAddBacklogTask,
  onBacklogTaskChange,
  onCreate,
  onSearchChange,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.sprints);

  return (
    <Box sx={componentStyles.root}>
      <TextField
        size="small"
        placeholder={t("manager.search")}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        sx={componentStyles.search}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={16} />
              </InputAdornment>
            ),
          },
        }}
      />
      {!readOnly && (
        <>
          <Select
            size="small"
            displayEmpty
            value={backlogTaskId}
            onChange={(event) => onBacklogTaskChange(event.target.value)}
            sx={componentStyles.backlogSelect}
            renderValue={(value) =>
              value
                ? backlogTasks.find((task) => task.id === value)?.title
                : t("manager.chooseBacklog")
            }
          >
            {backlogTasks.map((task) => (
              <MenuItem key={task.id} value={task.id}>
                {task.key} · {task.title}
              </MenuItem>
            ))}
          </Select>
          <Button
            variant="outlined"
            startIcon={<Inbox size={16} />}
            disabled={!backlogTaskId || busy}
            onClick={onAddBacklogTask}
          >
            {t("manager.addSelected")}
          </Button>
          <Button
            variant="contained"
            startIcon={<Plus size={16} />}
            onClick={onCreate}
          >
            {t("manager.newTask")}
          </Button>
        </>
      )}
    </Box>
  );
};
