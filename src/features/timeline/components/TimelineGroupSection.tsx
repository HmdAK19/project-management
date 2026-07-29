import { Box, Chip, Stack, Typography } from "@mui/material";
import { ChevronDown, Layers3 } from "lucide-react";
import type { TimelineGroup } from "@features/timeline/types";
import { TimelineTaskRow } from "./TimelineTaskRow";
import { TIMELINE_SIDEBAR_WIDTH } from "./timelinePresentation";
import {
  componentStyles,
  getGroupHeaderSx,
} from "./TimelineGroupSection.styles";

interface Props {
  group: TimelineGroup;
  rangeStart: Date;
  timelineWidth: number;
  width: number;
}
export const TimelineGroupSection = ({
  group,
  rangeStart,
  timelineWidth,
  width,
}: Props) => (
  <>
    <Box sx={getGroupHeaderSx(timelineWidth, TIMELINE_SIDEBAR_WIDTH)}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        sx={componentStyles.title}
      >
        <ChevronDown size={15} />
        <Layers3 size={16} />
        <Typography variant="body2" fontWeight={800}>
          {group.name}
        </Typography>
        <Chip
          label={group.tasks.length}
          size="small"
          sx={componentStyles.count}
        />
      </Stack>
      <Box />
    </Box>
    {group.tasks.map((task) => (
      <TimelineTaskRow
        key={task.id}
        task={task}
        rangeStart={rangeStart}
        timelineWidth={timelineWidth}
        width={width}
      />
    ))}
  </>
);
