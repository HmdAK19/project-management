import type { ElementType, ReactNode } from "react";
import { Stack } from "@mui/material";
import { Virtuoso } from "react-virtuoso";

import { LoadingTransition } from "@shared/components/feedback";

type VirtualListProps<T> = {
  data: T[];
  renderItem: (item: T, index: number) => ReactNode;
  loadMore?: () => void;
  hasNextPage?: boolean;
  isLoading?: boolean;
  overscan?: number;
  size?: { height?: number; width?: number };
  skeletons: ElementType;
};

export const VirtualList = <T,>({
  data,
  renderItem,
  loadMore,
  hasNextPage = false,
  isLoading = false,
  overscan = 100,
  size,
  skeletons: Skeletons,
}: VirtualListProps<T>) => {
  return (
    <LoadingTransition
      loading={isLoading && data.length === 0}
      fallback={<Stack spacing={1}><Skeletons count={5} /></Stack>}
    >
      <Virtuoso
        data={data}
        itemContent={(index, item) => renderItem(item, index)}
        endReached={() => hasNextPage && loadMore?.()}
        overscan={overscan}
        useWindowScroll={!size}
      />
    </LoadingTransition>
  );
};
