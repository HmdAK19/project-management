import { useState } from "react";
import { Stack, Skeleton, Box } from "@mui/material";
import { AddTaskInline, TaskCard } from "@features/tasks/components";
import { VirtualList } from "@/shared/components";
import type { Task } from "@/features/tasks/types";
import type { Column } from "@features/columns/types";
import { ColumnHeader } from "./ColumnHeader";
import { ColumnMenu } from "./ColumnMenu";
import { ColumnCardRoot } from "@features/columns/styles";

type ColumnProps = {
  column: Column;
  onDelete: () => void;
  onUpdate: (name: string) => void;
  onCreateTask: (title: string) => void;
};

export const ColumnCard = ({
  column,
  onDelete,
  onUpdate,
  onCreateTask,
}: ColumnProps) => {
  const [menuEl, setMenuEl] = useState<HTMLElement | null>(null);

  return (
    <ColumnCardRoot>
      <ColumnHeader
        name={column.name}
        onUpdate={onUpdate}
        onMenuClick={(e) => setMenuEl(e.currentTarget)}
      />

      <Stack>
        <VirtualList<Task>
          data={column.tasks}
          renderItem={(task) => (
            <Box sx={{ paddingBottom: 1 }}>
              <TaskCard key={task.id} task={task} />
            </Box>
          )}
          hasNextPage={false}
          overscan={100}
          skeletons={Skeleton}
        />
        <AddTaskInline onCreate={onCreateTask} />
      </Stack>

      <ColumnMenu
        anchorEl={menuEl}
        onClose={() => setMenuEl(null)}
        onDelete={onDelete}
      />
    </ColumnCardRoot>
  );
};
