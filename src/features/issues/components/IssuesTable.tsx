import { Avatar, Chip, Skeleton, Stack, Typography } from "@mui/material";
import { Calendar, Layers3, ListTodo } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { normalizeTaskLabels, PriorityBadge } from "@features/tasks";
import { VirtualTable, type VirtualTableColumn } from "@shared/components";
import { formatPersianDate } from "@shared/utils";

import type { IssueItem } from "../types";
import { componentStyles } from "./IssuesTable.styles";

const statusColor = {
  backlog: "default",
  todo: "info",
  in_progress: "primary",
  review: "warning",
  done: "success",
} as const;
const RowSkeletons = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <Skeleton key={index} variant="rounded" height={53} />
  ));

type Props = {
  issues: IssueItem[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
};

export const IssuesTable = ({
  issues,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.issues);
  const columns: VirtualTableColumn<IssueItem>[] = [
    {
      key: "key",
      header: t("table.key"),
      width: 90,
      render: (issue) => (
        <Typography variant="caption" fontWeight={800} color="primary.main">
          {issue.key}
        </Typography>
      ),
    },
    {
      key: "issue",
      header: t("table.issue"),
      render: (issue) => {
        const labels = normalizeTaskLabels(issue.labels);
        return (
          <>
            <Typography variant="body2" fontWeight={750} noWrap>
              {issue.title}
            </Typography>
            {labels.length > 0 && (
              <Stack
                direction="row"
                spacing={0.5}
                sx={componentStyles.issuesTableSection}
              >
                {labels.slice(0, 2).map((label) => (
                  <Chip
                    key={label}
                    size="small"
                    label={label}
                    variant="outlined"
                    sx={componentStyles.statusBadge}
                  />
                ))}
              </Stack>
            )}
          </>
        );
      },
    },
    {
      key: "status",
      header: t("table.status"),
      render: (issue) => (
        <Chip
          size="small"
          color={statusColor[issue.status]}
          label={t(`status.${issue.status}`)}
          sx={componentStyles.primaryStatusBadge}
        />
      ),
    },
    {
      key: "priority",
      header: t("table.priority"),
      render: (issue) => <PriorityBadge priority={issue.priority} />,
    },
    {
      key: "assignee",
      header: t("table.assignee"),
      render: (issue) => (
        <Stack direction="row" spacing={1} alignItems="center">
          <Avatar sx={componentStyles.unassignedAvatar}>
            {issue.assignee
              ?.split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2) ?? "—"}
          </Avatar>
          <Typography variant="caption" noWrap>
            {issue.assignee ?? t("table.unassigned")}
          </Typography>
        </Stack>
      ),
    },
    {
      key: "location",
      header: t("table.location"),
      render: (issue) => (
        <Stack direction="row" spacing={0.75} alignItems="center">
          {issue.location === "sprint" ? (
            <Layers3 size={14} />
          ) : (
            <ListTodo size={14} />
          )}
          <Typography variant="caption" noWrap>
            {issue.sprintName ?? t("table.backlog")}
          </Typography>
        </Stack>
      ),
    },
    {
      key: "dueDate",
      header: t("table.dueDate"),
      render: (issue) => {
        const overdue =
          issue.status !== "done" &&
          Boolean(issue.dueDate) &&
          new Date(issue.dueDate!) < new Date();
        return (
          <Stack
            direction="row"
            spacing={0.75}
            alignItems="center"
            sx={{ color: overdue ? "error.main" : "text.secondary" }}
          >
            <Calendar size={14} />
            <Typography
              variant="caption"
              fontWeight={overdue ? 800 : 500}
              noWrap
            >
              {issue.dueDate
                ? formatPersianDate(issue.dueDate)
                : t("table.noDate")}
            </Typography>
          </Stack>
        );
      },
    },
  ];

  return (
    <VirtualTable
      data={issues}
      columns={columns}
      skeletons={RowSkeletons}
      getRowKey={(issue) => issue.id}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      loadMore={onLoadMore}
      ariaLabel={t("table.aria")}
    />
  );
};
