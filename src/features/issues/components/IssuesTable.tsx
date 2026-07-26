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
import { Calendar, Layers3, ListTodo } from "lucide-react";
import { PriorityBadge } from "@features/tasks/components/ui";
import type { IssueItem } from "@features/issues/types";
import { normalizeTaskLabels } from "@features/tasks/domain/normalizeTaskLabels";
import { formatPersianDate } from "@shared/utils/date";

const statusColor = {
  backlog: "default",
  todo: "info",
  in_progress: "primary",
  review: "warning",
  done: "success",
} as const;
const statusLabel = (status: IssueItem["status"]) =>
  status.replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase());

export const IssuesTable = ({ issues }: { issues: IssueItem[] }) => (
  <TableContainer sx={{ maxHeight: "calc(100vh - 350px)", minHeight: 360 }}>
    <Table stickyHeader size="small" aria-label="All project issues">
      <TableHead>
        <TableRow>
          <TableCell sx={{ width: 120 }}>Key</TableCell>
          <TableCell>Issue</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Priority</TableCell>
          <TableCell>Assignee</TableCell>
          <TableCell>Location</TableCell>
          <TableCell>Due date</TableCell>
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
            <TableRow
              hover
              key={issue.id}
              sx={{ cursor: "pointer", "& td": { py: 1.35 } }}
            >
              <TableCell>
                <Typography
                  variant="caption"
                  fontWeight={800}
                  color="primary.main"
                >
                  {issue.key}
                </Typography>
              </TableCell>
              <TableCell sx={{ minWidth: 260 }}>
                <Typography variant="body2" fontWeight={750} noWrap>
                  {issue.title}
                </Typography>
                {labels.length > 0 && (
                  <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                    {labels.slice(0, 2).map((item) => (
                      <Chip
                        key={item}
                        size="small"
                        label={item}
                        variant="outlined"
                        sx={{ height: 19, fontSize: 10 }}
                      />
                    ))}
                  </Stack>
                )}
              </TableCell>
              <TableCell>
                <Chip
                  size="small"
                  color={statusColor[issue.status]}
                  label={statusLabel(issue.status)}
                  sx={{ fontWeight: 700, height: 24 }}
                />
              </TableCell>
              <TableCell>
                <PriorityBadge priority={issue.priority} />
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Avatar sx={{ width: 27, height: 27, fontSize: 10 }}>
                    {issue.assignee
                      ?.split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2) ?? "—"}
                  </Avatar>
                  <Typography variant="caption" noWrap>
                    {issue.assignee ?? "Unassigned"}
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
                    {issue.sprintName ?? "Backlog"}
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
                      : "No date"}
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
      sx={{ opacity: 0, height: 1 }}
    />
  </TableContainer>
);
