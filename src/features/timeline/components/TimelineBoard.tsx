import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import {
  differenceInDays,
  groupTimelineItems,
  startOfDay,
} from "@features/timeline/domain";
import type {
  TimelineItem,
  TimelineRange,
  TimelineScale,
} from "@features/timeline/types";
import { TimelineCalendarHeader } from "./TimelineCalendarHeader";
import { TimelineGroupSection } from "./TimelineGroupSection";
import {
  TIMELINE_SIDEBAR_WIDTH,
  timelineCellWidth,
} from "./timelinePresentation";
import {
  componentStyles,
  getContentSx,
  getTodayMarkerSx,
} from "./TimelineBoard.styles";

interface TimelineBoardProps {
  items: TimelineItem[];
  range: TimelineRange;
  scale: TimelineScale;
  scrollToken: number;
}
export const TimelineBoard = ({
  items,
  range,
  scale,
  scrollToken,
}: TimelineBoardProps) => {
  const viewport = useRef<HTMLDivElement>(null);
  const width = timelineCellWidth[scale];
  const groups = groupTimelineItems(items);
  const today = startOfDay(new Date());
  const todayOffset = differenceInDays(today, range.start) * width;
  const timelineWidth = range.days.length * width;

  useEffect(() => {
    if (viewport.current)
      viewport.current.scrollLeft = Math.max(
        0,
        todayOffset - viewport.current.clientWidth / 2,
      );
  }, [scrollToken, todayOffset]);

  return (
    <Box ref={viewport} sx={componentStyles.root}>
      <Box sx={getContentSx(TIMELINE_SIDEBAR_WIDTH + timelineWidth)}>
        <TimelineCalendarHeader
          days={range.days}
          timelineWidth={timelineWidth}
          today={today}
          width={width}
        />
        <Box
          sx={getTodayMarkerSx(
            TIMELINE_SIDEBAR_WIDTH + todayOffset + width / 2,
          )}
        />
        {groups.map((group) => (
          <TimelineGroupSection
            key={group.id}
            group={group}
            rangeStart={range.start}
            timelineWidth={timelineWidth}
            width={width}
          />
        ))}
      </Box>
    </Box>
  );
};
