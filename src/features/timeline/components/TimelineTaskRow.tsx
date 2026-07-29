import {
  Avatar,
  Box,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { Flag } from "lucide-react";
import { differenceInDays } from "@features/timeline/domain";
import type { TimelineItem } from "@features/timeline/types";
import { formatPersianDate } from "@shared/utils/date";
import {
  TIMELINE_SIDEBAR_WIDTH,
  timelinePriorityColors,
} from "./timelinePresentation";
import {
  componentStyles,
  getBarProgressSx,
  getBarSx,
  getGridSx,
  getTimelineCellsSx,
} from "./TimelineTaskRow.styles";

interface Props {
  rangeStart: Date;
  task: TimelineItem;
  timelineWidth: number;
  width: number;
}
export const TimelineTaskRow = ({
  rangeStart,
  task,
  timelineWidth,
  width,
}: Props) => {
  const theme = useTheme();
  const left = differenceInDays(task.start, rangeStart) * width;
  const barWidth = Math.max(
    width * 0.85,
    (differenceInDays(task.end, task.start) + 1) * width - 8,
  );
  const color = timelinePriorityColors[task.priority];
  const initials =
    task.assignee
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2) ?? "—";
  return (
    <Box sx={getGridSx(timelineWidth, TIMELINE_SIDEBAR_WIDTH)}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.25}
        sx={componentStyles.summary}
      >
        <Avatar
          sx={{
            ...componentStyles.assignee,
            bgcolor: task.assignee
              ? "primary.main"
              : "action.disabledBackground",
          }}
        >
          {initials}
        </Avatar>
        <Box sx={componentStyles.summaryText}>
          <Typography variant="body2" fontWeight={700} noWrap>
            {task.title}
          </Typography>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Typography variant="caption" color="text.secondary">
              {task.key}
            </Typography>
            <Flag size={11} color={color} />
            <Typography variant="caption" color="text.secondary">
              {task.progress}%
            </Typography>
          </Stack>
        </Box>
      </Stack>
      <Box sx={getTimelineCellsSx(width, theme.palette.divider)}>
        <Tooltip
          arrow
          title={
            <Box>
              <Typography variant="subtitle2">{task.title}</Typography>
              <Typography variant="caption">
                {formatPersianDate(task.start)} → {formatPersianDate(task.end)}{" "}
                · {task.progress}% complete
              </Typography>
            </Box>
          }
        >
          <Box sx={getBarSx(left, barWidth, color)}>
            <LinearProgress
              variant="determinate"
              value={task.progress}
              sx={getBarProgressSx(color)}
            />
            <Typography
              variant="caption"
              fontWeight={800}
              sx={componentStyles.barTitle}
            >
              {task.title}
            </Typography>
          </Box>
        </Tooltip>
      </Box>
    </Box>
  );
};
