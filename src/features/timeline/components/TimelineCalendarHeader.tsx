import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { formatPersianDate } from "@shared/utils";

import {
  componentStyles,
  getCalendarGridSx,
  getDayCellSx,
} from "./TimelineCalendarHeader.styles";
import { TIMELINE_SIDEBAR_WIDTH } from "./timelinePresentation";

interface Props {
  days: Date[];
  timelineWidth: number;
  today: Date;
  width: number;
}
const sameDay = (left: Date, right: Date) =>
  left.toDateString() === right.toDateString();
const monthLabel = (date: Date) => formatPersianDate(date, { month: "short" });
export const TimelineCalendarHeader = ({
  days,
  timelineWidth,
  today,
  width,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.timeline);

  return (
    <Box sx={getCalendarGridSx(timelineWidth, TIMELINE_SIDEBAR_WIDTH)}>
      <Box sx={componentStyles.workItemHeader}>
        <Typography
          variant="caption"
          fontWeight={800}
          color="text.secondary"
          letterSpacing=".08em"
        >
          {t("calendar.workItem")}
        </Typography>
      </Box>
      <Box sx={componentStyles.daysRow}>
        {days.map((day, index) => {
          const previous = days[index - 1];
          const month = monthLabel(day);
          const monthChanged = !previous || month !== monthLabel(previous);
          const isToday = sameDay(day, today);
          return (
            <Box key={day.toISOString()} sx={getDayCellSx(width, day)}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={componentStyles.monthLabel}
              >
                {monthChanged ? month : ""}
              </Typography>
              <Typography
                variant="body2"
                fontWeight={isToday ? 800 : 600}
                color={isToday ? "primary.main" : "text.primary"}
              >
                {formatPersianDate(day, { day: "numeric" })}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
