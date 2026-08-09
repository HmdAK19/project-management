import { Box, Chip, Stack, Typography } from "@mui/material";

import type { ActivityGroup } from "../types";
import { ActivityRow } from "./ActivityRow";
import { componentStyles } from "./ActivityTimeline.styles";

export const ActivityTimeline = ({ groups }: { groups: ActivityGroup[] }) => (
  <Stack spacing={2.5}>
    {groups.map((group) => (
      <Box key={group.date} sx={componentStyles.primaryTimeline}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={componentStyles.contentGroup}
        >
          <Typography variant="subtitle2" fontWeight={850}>
            {group.label}
          </Typography>
          <Chip
            size="small"
            label={group.items.length}
            sx={componentStyles.primaryStatusBadge}
          />
          <Box sx={componentStyles.separator} />
        </Stack>
        {group.items.map((log, index) => (
          <ActivityRow
            key={log.id}
            log={log}
            isLast={index === group.items.length - 1}
          />
        ))}
      </Box>
    ))}
  </Stack>
);
