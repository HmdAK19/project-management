import { memo, useState } from "react";
import { Paper, Stack, IconButton, Checkbox, styled } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

import { TaskTitle } from "./TaskTitle";
import { TaskMenu } from "./TaskMenu";
import type { Task } from "@features/tasks/types";
import { useColumnActions } from "@/features/columns/hooks";
import { TASK_ACTION_BTN_CLASS } from "@features/tasks/constants";
import { TaskActionButton } from "@/features/tasks/styles";

type Props = {
  columnId: string;
  task: Task;
};

const Root = styled(Paper)(({ theme }) => ({
  cursor: "pointer",
  padding: theme.spacing(1),
  borderRadius: theme.spacing(1),
  ":hover": {
    backgroundColor: theme.palette.action.disabledBackground,
    [`& .${TASK_ACTION_BTN_CLASS}`]: {
      opacity: 1,
      pointerEvents: "auto",
    },
  },
  transition: "0.5s all",
}));

export const TaskCard = memo(({ columnId, task }: Props) => {
  const [menuEl, setMenuEl] = useState<HTMLElement | null>(null);
  const { deleteTask } = useColumnActions();

  return (
    <Root variant="elevation">
      <Stack spacing={1}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <TaskTitle task={task} />
          <TaskActionButton
            size="small"
            className={TASK_ACTION_BTN_CLASS}
            onClick={(e) => setMenuEl(e.currentTarget)}
          >
            <MoreHorizIcon fontSize="small" />
          </TaskActionButton>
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
    </Root>
  );
});
