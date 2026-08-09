import type { ElementType, ReactNode } from "react";

import { Stack } from "@mui/material";
import { Virtuoso } from "react-virtuoso";

import { useVirtualScrollParent } from "./virtualScrollContext";

type VirtualListProps<T> = {
  data: T[];
  renderItem: (item: T, index: number) => ReactNode;
  loadMore?: () => void;
  hasNextPage?: boolean;
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  overscan?: number;
  size?: { height?: number; width?: number };
  skeletons: ElementType;
  getItemKey?: (item: T, index: number) => string | number;
  ariaLabel?: string;
};

export const VirtualList = <T,>({
  data,
  renderItem,
  loadMore,
  hasNextPage = false,
  isLoading = false,
  isFetchingNextPage = false,
  overscan = 100,
  size,
  skeletons: Skeletons,
  getItemKey,
  ariaLabel,
}: VirtualListProps<T>) => {
  const scrollParent = useVirtualScrollParent();

  if (isLoading && data.length === 0) {
    return <Stack spacing={1}>{<Skeletons count={5} />}</Stack>;
  }

  return (
    <Virtuoso
      aria-label={ariaLabel}
      data={data}
      computeItemKey={
        getItemKey ? (index, item) => getItemKey(item, index) : undefined
      }
      itemContent={(index, item) => renderItem(item, index)}
      endReached={() => hasNextPage && !isFetchingNextPage && loadMore?.()}
      overscan={overscan}
      customScrollParent={!size ? (scrollParent ?? undefined) : undefined}
      useWindowScroll={!size && !scrollParent}
      style={size}
      components={{
        Footer: () =>
          isFetchingNextPage ? (
            <Stack spacing={1} py={2} role="status" aria-live="polite">
              <Skeletons count={3} />
            </Stack>
          ) : null,
      }}
    />
  );
};
