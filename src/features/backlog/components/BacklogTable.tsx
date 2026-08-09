import {
  Box,
  Checkbox,
  Chip,
  IconButton,
  Skeleton,
  Tooltip,
  Typography,
} from "@mui/material";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { SprintTask } from "@features/tasks";
import { VirtualTable, type VirtualTableColumn } from "@shared/components";
import { formatPersianDate } from "@shared/utils";

import { componentStyles } from "./BacklogTable.styles";

interface Props {
  tasks: SprintTask[];
  selected: string[];
  disabled?: boolean;
  readOnly?: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  onSelectionChange: (ids: string[]) => void;
  onEdit: (task: SprintTask) => void;
  onDelete: (task: SprintTask) => void;
}

const priorityColor = {
  low: "default",
  medium: "info",
  high: "warning",
  urgent: "error",
} as const;
const RowSkeletons = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <Skeleton key={index} variant="rounded" height={58} />
  ));

export const BacklogTable = ({
  tasks,
  selected,
  disabled,
  readOnly = false,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onSelectionChange,
  onEdit,
  onDelete,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.backlog);
  const allSelected =
    tasks.length > 0 && tasks.every((task) => selected.includes(task.id));
  const toggleAll = () =>
    onSelectionChange(
      allSelected
        ? selected.filter((id) => !tasks.some((task) => task.id === id))
        : [...new Set([...selected, ...tasks.map((task) => task.id)])],
    );

  const columns: VirtualTableColumn<SprintTask>[] = [
    ...(!readOnly
      ? [
          {
            key: "selection",
            header: (
              <Checkbox
                checked={allSelected}
                indeterminate={
                  !allSelected &&
                  tasks.some((task) => selected.includes(task.id))
                }
                onChange={toggleAll}
                inputProps={{ "aria-label": t("table.selectAll") }}
              />
            ),
            width: 48,
            render: (task: SprintTask) => (
              <Checkbox
                disabled={disabled}
                checked={selected.includes(task.id)}
                onChange={() =>
                  onSelectionChange(
                    selected.includes(task.id)
                      ? selected.filter((id) => id !== task.id)
                      : [...selected, task.id],
                  )
                }
                inputProps={{ "aria-label": task.title }}
              />
            ),
          },
        ]
      : []),
    {
      key: "item",
      header: t("table.workItem"),
      render: (task) => (
        <Box sx={componentStyles.constrainedContent}>
          <Typography variant="caption" color="primary.main" fontWeight={700}>
            {task.key}
          </Typography>
          <Typography variant="body2" fontWeight={650}>
            {task.title}
          </Typography>
          {task.description && (
            <Typography
              variant="caption"
              color="text.secondary"
              noWrap
              display="block"
            >
              {task.description}
            </Typography>
          )}
        </Box>
      ),
    },
    {
      key: "priority",
      header: t("table.priority"),
      render: (task) => (
        <Chip
          size="small"
          color={priorityColor[task.priority]}
          label={t(`priority.${task.priority}`)}
          sx={componentStyles.priorityBadge}
        />
      ),
    },
    {
      key: "status",
      header: t("table.status"),
      render: (task) => (
        <Chip
          size="small"
          variant="outlined"
          label={t(`status.${task.status}`)}
        />
      ),
    },
    {
      key: "dueDate",
      header: t("table.dueDate"),
      render: (task) =>
        task.dueDate ? (
          formatPersianDate(task.dueDate)
        ) : (
          <Typography variant="caption" color="text.secondary">
            {t("table.notSet")}
          </Typography>
        ),
    },
    {
      key: "assignee",
      header: t("table.assignee"),
      render: (task) =>
        task.assigneeName ?? (
          <Typography variant="caption" color="text.secondary">
            {t("table.unassigned")}
          </Typography>
        ),
    },
    ...(!readOnly
      ? [
          {
            key: "actions",
            header: t("table.actions"),
            align: "right" as const,
            render: (task: SprintTask) => (
              <>
                <Tooltip title={t("table.edit")}>
                  <IconButton
                    size="small"
                    onClick={() => onEdit(task)}
                    aria-label={t("table.edit")}
                  >
                    <Pencil size={16} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={t("table.delete")}>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(task)}
                    aria-label={t("table.delete")}
                  >
                    <Trash2 size={16} />
                  </IconButton>
                </Tooltip>
              </>
            ),
          },
        ]
      : []),
  ];

  return (
    <VirtualTable
      data={tasks}
      columns={columns}
      skeletons={RowSkeletons}
      getRowKey={(task) => task.id}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      loadMore={onLoadMore}
      ariaLabel={t("table.aria")}
    />
  );
};
