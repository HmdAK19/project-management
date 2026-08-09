import { Box, Chip, Skeleton, Stack, Typography } from "@mui/material";

import { VirtualList } from "@shared/components";

import type { ActivityGroup } from "../types";
import { ActivityRow } from "./ActivityRow";
import { componentStyles } from "./ActivityTimeline.styles";

type Props = {
  groups: ActivityGroup[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
};

const TimelineSkeletons = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <Skeleton key={index} variant="rounded" height={75} />
  ));

export const ActivityTimeline = ({
  groups,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}: Props) => (
  <VirtualList
    data={groups}
    skeletons={TimelineSkeletons}
    getItemKey={(group) => group.date}
    hasNextPage={hasNextPage}
    isFetchingNextPage={isFetchingNextPage}
    loadMore={onLoadMore}
    renderItem={(group) => (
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
    )}
  />
);
