import type { ElementType, ReactNode } from "react";

import { Stack } from "@mui/material";
import { Virtuoso } from "react-virtuoso";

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
  if (isLoading && data.length === 0) {
    return <Stack spacing={1}>{<Skeletons count={5} />}</Stack>;
  }

  return (
    <Virtuoso
      data={data}
      itemContent={(index, item) => renderItem(item, index)}
      endReached={() => hasNextPage && loadMore?.()}
      overscan={overscan}
      useWindowScroll={!size}
    />
  );
};
