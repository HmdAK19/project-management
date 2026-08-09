import type { ElementType, ReactNode } from "react";

import type { BreakpointValues } from "@/shared/types";
import { Box } from "@mui/material";
import { VirtuosoGrid } from "react-virtuoso";

import { useCurrentBreakpoint } from "../../hooks/useCurrentBreakpoint";
import { ResponsiveGridContainer } from "../layout/ResponsiveGridContainer";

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
  ...otherProps
}: VirtualGridProps<T>) => {
  const currentBreakpoint = useCurrentBreakpoint();
  const skeletonCount =
    columns[currentBreakpoint as keyof BreakpointValues] || 3;

  return (
    <VirtuosoGrid
      style={size}
      useWindowScroll={!size}
      data={data}
      endReached={() => hasNextPage && loadMore?.()}
      overscan={overscan}
      components={{
        List: (props) => (
          <ResponsiveGridContainer columns={columns} {...props} />
        ),
        Item: (props) => <Box {...props} />,
        Footer: () =>
          (isLoading || isFetchingNextPage) && (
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
