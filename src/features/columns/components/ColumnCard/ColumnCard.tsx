import { useState } from "react";
import { Box, Typography, Stack, Skeleton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { AddTaskInline, TaskCard } from "@features/tasks/components";
import { VirtualList } from "@/shared/components";
import type { Task } from "@/features/tasks/types";
import type { Column } from "@features/columns/types";
import { ColumnHeader } from "../ColumnHeader";
import { ColumnMenu } from "../ColumnMenu";
import { Root } from "./ColumnCard.styles";

type ColumnProps = {
  column: Column;
  onDelete: () => void;
  onUpdate: (name: string) => void;
};

export const ColumnCard = ({ column, onDelete, onUpdate }: ColumnProps) => {
  const [menuEl, setMenuEl] = useState<HTMLElement | null>(null);

  return (
    <Root width={250}>
      <ColumnHeader
        name={column.name}
        onUpdate={onUpdate}
        onMenuClick={(e) => setMenuEl(e.currentTarget)}
      />

      <Stack spacing={1}>
        <VirtualList<Task>
          data={column.tasks}
          renderItem={(task) => <TaskCard key={task?.id} task={task} />}
          hasNextPage={false}
          overscan={100}
          skeletons={Skeleton}
        />
        <Stack spacing={1} mt={1}>
          {column.tasks?.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
          <AddTaskInline
            onCreate={(name) => {
              // createTask(column.id, { name })
            }}
          />
        </Stack>
      </Stack>

      <ColumnMenu
        anchorEl={menuEl}
        onClose={() => setMenuEl(null)}
        onDelete={onDelete}
      />
    </Root>
  );
};
