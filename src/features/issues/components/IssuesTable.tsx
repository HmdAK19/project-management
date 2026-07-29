import {
  Avatar,
  Chip,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Calendar, Layers3, ListTodo } from "lucide-react";

import { NAMESPACES } from "@app/i18n";
import { PriorityBadge } from "@features/tasks";
import type { IssueItem } from "@features/issues/types";
import { normalizeTaskLabels } from "@features/tasks";
import { formatPersianDate } from "@shared/utils/date";
import { componentStyles } from "./IssuesTable.styles";

const statusColor = {
  backlog: "default",
  todo: "info",
  in_progress: "primary",
  review: "warning",
  done: "success",
} as const;

export const IssuesTable = ({ issues }: { issues: IssueItem[] }) => {
  const { t } = useTranslation(NAMESPACES.issues);

  return (
    <TableContainer sx={componentStyles.root}>
      <Table stickyHeader size="small" aria-label={t("table.aria")}>
        <TableHead>
          <TableRow>
            <TableCell sx={componentStyles.dataColumn}>
              {t("table.key")}
            </TableCell>
            <TableCell>{t("table.issue")}</TableCell>
            <TableCell>{t("table.status")}</TableCell>
            <TableCell>{t("table.priority")}</TableCell>
            <TableCell>{t("table.assignee")}</TableCell>
            <TableCell>{t("table.location")}</TableCell>
            <TableCell>{t("table.dueDate")}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {issues.map((issue) => {
            const labels = normalizeTaskLabels(issue.labels);
            const overdue =
              issue.status !== "done" &&
              Boolean(issue.dueDate) &&
              new Date(issue.dueDate!) < new Date();
            return (
              <TableRow hover key={issue.id} sx={componentStyles.tableRow}>
                <TableCell>
                  <Typography
                    variant="caption"
                    fontWeight={800}
                    color="primary.main"
                  >
                    {issue.key}
                  </Typography>
                </TableCell>
                <TableCell sx={componentStyles.summaryColumn}>
                  <Typography variant="body2" fontWeight={750} noWrap>
                    {issue.title}
                  </Typography>
                  {labels.length > 0 && (
                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={componentStyles.issuesTableSection}
                    >
                      {labels.slice(0, 2).map((item) => (
                        <Chip
                          key={item}
                          size="small"
                          label={item}
                          variant="outlined"
                          sx={componentStyles.statusBadge}
                        />
                      ))}
                    </Stack>
                  )}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    color={statusColor[issue.status]}
                    label={t(`status.${issue.status}`)}
                    sx={componentStyles.primaryStatusBadge}
                  />
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={issue.priority} />
                </TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>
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
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <LinearProgress
        variant="determinate"
        value={100}
        sx={componentStyles.linearProgress}
      />
    </TableContainer>
  );
};
