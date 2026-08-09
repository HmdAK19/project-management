import { forwardRef, type ElementType, type ReactNode } from "react";

import {
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { TableVirtuoso, type TableComponents } from "react-virtuoso";

import { useVirtualScrollParent } from "./virtualScrollContext";

export type VirtualTableColumn<T> = {
  key: string;
  header: ReactNode;
  render: (item: T) => ReactNode;
  align?: "left" | "center" | "right";
  width?: number | string;
};

type VirtualTableProps<T> = {
  data: T[];
  columns: VirtualTableColumn<T>[];
  loadMore?: () => void;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  isLoading?: boolean;
  overscan?: number;
  getRowKey?: (item: T, index: number) => string | number;
  skeletons: ElementType;
  ariaLabel?: string;
  size?: { height?: number | string; width?: number | string };
};

const tableComponents: TableComponents<unknown> = {
  Scroller: forwardRef<HTMLDivElement>((props, ref) => (
    <TableContainer component={Paper} {...props} ref={ref} />
  )),
  Table: (props) => <Table {...props} size="small" stickyHeader />,
  TableHead,
  TableRow,
  TableBody: forwardRef<HTMLTableSectionElement>((props, ref) => (
    <TableBody {...props} ref={ref} />
  )),
};

export const VirtualTable = <T,>({
  data,
  columns,
  loadMore,
  hasNextPage = false,
  isFetchingNextPage = false,
  isLoading = false,
  overscan = 200,
  getRowKey,
  skeletons: Skeletons,
  ariaLabel,
  size,
}: VirtualTableProps<T>) => {
  const scrollParent = useVirtualScrollParent();

  if (isLoading && data.length === 0) {
    return (
      <Stack spacing={1} p={2} role="status" aria-live="polite">
        <Skeletons count={5} />
      </Stack>
    );
  }

  return (
    <TableVirtuoso
      aria-label={ariaLabel}
      data={data}
      components={tableComponents as TableComponents<T>}
      computeItemKey={
        getRowKey ? (index, item) => getRowKey(item, index) : undefined
      }
      fixedHeaderContent={() => (
        <TableRow>
          {columns.map((column) => (
            <TableCell
              key={column.key}
              align={column.align}
              sx={{ width: column.width, whiteSpace: "nowrap" }}
            >
              {column.header}
            </TableCell>
          ))}
        </TableRow>
      )}
      itemContent={(_index, item) =>
        columns.map((column) => (
          <TableCell key={column.key} align={column.align}>
            {column.render(item)}
          </TableCell>
        ))
      }
      endReached={() => hasNextPage && !isFetchingNextPage && loadMore?.()}
      increaseViewportBy={overscan}
      customScrollParent={!size ? (scrollParent ?? undefined) : undefined}
      useWindowScroll={!size && !scrollParent}
      style={size}
      fixedFooterContent={() =>
        isFetchingNextPage ? (
          <TableRow>
            <TableCell colSpan={columns.length} sx={{ p: 0 }}>
              <LinearProgress aria-label="Loading more rows" />
            </TableCell>
          </TableRow>
        ) : null
      }
    />
  );
};
