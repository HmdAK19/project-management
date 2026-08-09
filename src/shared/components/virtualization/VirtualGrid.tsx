import type { ElementType, ReactNode } from "react";

import type { BreakpointValues } from "@/shared/types";
import { Box } from "@mui/material";
import { VirtuosoGrid } from "react-virtuoso";

import { useCurrentBreakpoint } from "../../hooks/useCurrentBreakpoint";
import { ResponsiveGridContainer } from "../layout/ResponsiveGridContainer";
import { useVirtualScrollParent } from "./virtualScrollContext";

type VirtualGridProps<T> = {
  data: T[];
  renderItem: (item: T, index: number) => ReactNode;
  loadMore?: () => void;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  isLoading?: boolean;
  overscan?: number;
  columns?: BreakpointValues;
  size?: { height?: number; width?: number };
  skeletons: ElementType;
  getItemKey?: (item: T, index: number) => string | number;
  ariaLabel?: string;
};

export const VirtualGrid = <T,>({
  data,
  renderItem,
  loadMore,
  hasNextPage = false,
  isFetchingNextPage = false,
  isLoading = false,
  overscan = 200,
  columns = { xs: 1, sm: 2, md: 3, lg: 4, xl: 6 },
  size,
  skeletons: Skeletons,
  getItemKey,
  ariaLabel,
  ...otherProps
}: VirtualGridProps<T>) => {
  const scrollParent = useVirtualScrollParent();
  const currentBreakpoint = useCurrentBreakpoint();
  const skeletonCount =
    columns[currentBreakpoint as keyof BreakpointValues] || 3;

  if (isLoading && data.length === 0) {
    return (
      <ResponsiveGridContainer columns={columns}>
        <Skeletons count={Math.max(skeletonCount * 2, 4)} />
      </ResponsiveGridContainer>
    );
  }

  return (
    <VirtuosoGrid
      aria-label={ariaLabel}
      style={size}
      customScrollParent={!size ? (scrollParent ?? undefined) : undefined}
      useWindowScroll={!size && !scrollParent}
      data={data}
      computeItemKey={
        getItemKey ? (index, item) => getItemKey(item, index) : undefined
      }
      endReached={() => hasNextPage && !isFetchingNextPage && loadMore?.()}
      overscan={overscan}
      components={{
        List: (props) => (
          <ResponsiveGridContainer columns={columns} {...props} />
        ),
        Item: (props) => <Box {...props} />,
        Footer: () =>
          isFetchingNextPage && (
            <Box py={2}>
              <ResponsiveGridContainer columns={columns}>
                {<Skeletons count={skeletonCount} />}
              </ResponsiveGridContainer>
            </Box>
          ),
      }}
      itemContent={(index, item) => renderItem(item, index)}
      {...otherProps}
    />
  );
};
