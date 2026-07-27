import {
  Box,
  Button,
  Card,
  Chip,
  Collapse,
  Divider,
  IconButton,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
  alpha,
  useTheme,
} from "@mui/material";
import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Flag,
  MoreHorizontal,
  Pencil,
  Play,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Menu, MenuItem } from "@mui/material";
import { getSprintMetrics } from "@features/sprints/domain/sprintMetrics";
import type { Sprint } from "@features/sprints/types";
import { formatPersianDate } from "@shared/utils/date";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

interface SprintCardProps {
  sprint: Sprint;
  canStart: boolean;
  busy?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onStart?: () => void;
  onComplete?: () => void;
  taskContent?: ReactNode;
}

const statusColor = {
  active: "success",
  future: "info",
  completed: "default",
} as const;

const formatRange = (sprint: Sprint, translate: (key: string) => string) => {
  if (!sprint.startDate && !sprint.endDate) return translate("card.datesNotScheduled");
  const format = (value?: string) =>
    value
      ? formatPersianDate(value, { month: "short", day: "numeric" })
      : translate("card.open");
  return `${format(sprint.startDate)} — ${format(sprint.endDate)}`;
};

export const SprintCard = ({
  sprint,
  canStart,
  busy,
  onEdit,
  onDelete,
  onStart,
  onComplete,
  taskContent,
}: SprintCardProps) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.sprints);
  const metrics = getSprintMetrics(sprint);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [tasksOpen, setTasksOpen] = useState(sprint.status === "active");

  return (
    <Card
      variant="outlined"
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: 3,
        borderColor: sprint.status === "active" ? "success.main" : "divider",
        bgcolor:
          sprint.status === "active"
            ? alpha(theme.palette.success.main, 0.035)
            : "background.paper",
      }}
    >
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.75,
                flexWrap: "wrap",
              }}
            >
              <Typography variant="h6" fontWeight={700}>
                {sprint.name}
              </Typography>
              <Chip
                size="small"
                color={statusColor[sprint.status]}
                label={t(`status.${sprint.status}`)}
                sx={{ textTransform: "capitalize" }}
              />
            </Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
            >
              <CalendarDays size={15} /> {formatRange(sprint, (key) => t(key))}
            </Typography>
          </Box>
          {onEdit && onDelete && (
            <IconButton
              size="small"
              onClick={(event) => setAnchorEl(event.currentTarget)}
              disabled={busy}
            >
              <MoreHorizontal size={20} />
            </IconButton>
          )}
          {onEdit && onDelete && (
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  onEdit();
                }}
                sx={{ gap: 1 }}
              >
                <Pencil size={16} /> {t("card.edit")}
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  onDelete();
                }}
                sx={{ gap: 1, color: "error.main" }}
              >
                <Trash2 size={16} /> {t("card.delete")}
              </MenuItem>
            </Menu>
          )}
        </Box>

        {sprint.goal && (
          <Box
            sx={{
              display: "flex",
              gap: 1,
              p: 1.5,
              borderRadius: 2,
              bgcolor: "action.hover",
            }}
          >
            <Flag size={18} />
            <Typography variant="body2">{sprint.goal}</Typography>
          </Box>
        )}

        <Box>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}
          >
            <Typography variant="caption" color="text.secondary">
              Progress
            </Typography>
            <Typography variant="caption" fontWeight={700}>
              {metrics.progress}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={metrics.progress}
            color={sprint.status === "completed" ? "success" : "primary"}
            sx={{ height: 7, borderRadius: 4 }}
          />
        </Box>

        <Divider />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ display: "flex", gap: 2 }}>
            <Tooltip title={t("card.totalTasks")}>
              <Typography
                variant="body2"
                sx={{ display: "flex", gap: 0.5, alignItems: "center" }}
              >
                <Users size={16} /> {metrics.total}
              </Typography>
            </Tooltip>
            <Tooltip title={t("card.completedTasks")}>
              <Typography
                variant="body2"
                sx={{
                  display: "flex",
                  gap: 0.5,
                  alignItems: "center",
                  color: "success.main",
                }}
              >
                <CheckCircle2 size={16} /> {metrics.completed}
              </Typography>
            </Tooltip>
          </Box>
          <Button
            size="small"
            variant="text"
            endIcon={
              <ChevronDown
                size={16}
                style={{
                  transform: tasksOpen ? "rotate(180deg)" : undefined,
                  transition: "transform 180ms",
                }}
              />
            }
            onClick={() => setTasksOpen((value) => !value)}
          >
            {tasksOpen ? t("card.hideTasks") : onEdit ? t("card.manageTasks") : t("card.viewTasks")}
          </Button>
          {sprint.status === "future" && onStart && (
            <Button
              size="small"
              variant="contained"
              startIcon={<Play size={16} />}
              onClick={onStart}
              disabled={!canStart || busy}
            >
              Start sprint
            </Button>
          )}
          {sprint.status === "active" && onComplete && (
            <Button
              size="small"
              variant="contained"
              color="success"
              startIcon={<CheckCircle2 size={16} />}
              onClick={onComplete}
              disabled={busy}
            >
              Complete
            </Button>
          )}
        </Box>
        {taskContent && (
          <Collapse in={tasksOpen} unmountOnExit>
            <Divider sx={{ mb: 2 }} />
            {taskContent}
          </Collapse>
        )}
      </Stack>
    </Card>
  );
};
