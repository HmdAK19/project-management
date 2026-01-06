import { memo, useState } from "react";
import { Stack, Skeleton, Box } from "@mui/material";

import { ColumnHeader } from "./ColumnHeader";
import { ColumnMenu } from "./ColumnMenu";
import { AddTaskInline, TaskCard } from "@features/tasks/components";
import { VirtualList } from "@shared/components";
import type { Task } from "@features/tasks/types";
import type { Column } from "@features/columns/types";
import { ColumnCardRoot } from "@features/columns/styles";

type ColumnProps = {
  column: Column;
};

export const ColumnCard = memo(({ column }: ColumnProps) => {
  const [menuEl, setMenuEl] = useState<HTMLElement | null>(null);

  return (
    <ColumnCardRoot>
      <ColumnHeader
        column={column}
        onMenuClick={(e) => setMenuEl(e.currentTarget)}
      />

      <Stack>
        <VirtualList<Task>
          data={column.tasks}
          renderItem={(task) => (
            <Box sx={{ paddingBottom: 1 }}>
              <TaskCard key={task.id} columnId={column.id} task={task} />
            </Box>
          )}
          hasNextPage={false}
          overscan={100}
          skeletons={Skeleton}
        />
        <AddTaskInline columnId={column.id} />
      </Stack>

      <ColumnMenu
        columnId={column.id}
        anchorEl={menuEl}
        onClose={() => setMenuEl(null)}
      />
    </ColumnCardRoot>
  );
});
