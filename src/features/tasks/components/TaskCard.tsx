import { memo, useState } from "react";
import { Paper, Stack, IconButton, Checkbox } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

import { TaskTitle } from "./TaskTitle";
import { TaskMenu } from "./TaskMenu";
import type { Task } from "@features/tasks/types";
import { useColumnActions } from "@/features/columns/hooks";

type Props = {
  columnId: string;
  task: Task;
};

export const TaskCard = memo(({ columnId, task }: Props) => {
  const [menuEl, setMenuEl] = useState<HTMLElement | null>(null);
  const { deleteTask } = useColumnActions();

  return (
    <Paper variant="outlined" sx={{ p: 1.2, borderRadius: 2 }}>
      <Stack spacing={1}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <TaskTitle task={task} />
          <IconButton size="small" onClick={(e) => setMenuEl(e.currentTarget)}>
            <MoreHorizIcon fontSize="small" />
          </IconButton>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Checkbox size="small" />
          <IconButton size="small" sx={{ ml: "auto" }}>
            <PersonOutlineIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <TaskMenu
        anchorEl={menuEl}
        onClose={() => setMenuEl(null)}
        onDelete={() => {
          deleteTask(columnId, task.id);
        }}
      />
    </Paper>
  );
});
