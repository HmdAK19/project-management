import { Avatar, Box, LinearProgress, Typography } from "@mui/material";
import type { AnalyticsSnapshot } from "@features/analytics";
import { componentStyles } from "./TeamCapacity.styles";

interface Props {
  data: AnalyticsSnapshot["assignees"];
  empty: string;
  tasksLabel: string;
}

export const TeamCapacity = ({ data, empty, tasksLabel }: Props) => (
  <Box sx={componentStyles.root}>
    {!data.length ? (
      <Typography color="text.secondary" sx={componentStyles.emptyStateMessage}>
        {empty}
      </Typography>
    ) : (
      data.map((member) => (
        <Box key={member.name} sx={componentStyles.responsiveDataGrid}>
          <Avatar sx={componentStyles.memberAvatar}>
            {member.name.slice(0, 1)}
          </Avatar>
          <Typography
            variant="body2"
            noWrap
            sx={componentStyles.descriptionText}
          >
            {member.name}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={member.load}
            sx={componentStyles.linearProgress}
          />
          <Typography variant="caption" color="text.secondary">
            {member.total} {tasksLabel}
          </Typography>
        </Box>
      ))
    )}
  </Box>
);
