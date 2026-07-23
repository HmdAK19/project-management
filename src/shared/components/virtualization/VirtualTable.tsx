import type { ElementType, ReactNode } from "react";
import {
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Stack,
} from "@mui/material";
import { Virtuoso } from "react-virtuoso";

import { LoadingTransition } from "@shared/components/feedback";

type VirtualTableProps<T> = {
  data: T[];
  columns: { header: string; render: (item: T) => ReactNode }[];
  loadMore?: () => void;
  hasNextPage?: boolean;
  isLoading?: boolean;
  overscan?: number;
  getRowKey?: (item: T, index: number) => string | number;
  skeletons: ElementType;
};

export const VirtualTable = <T,>({
  data,
  columns,
  loadMore,
  hasNextPage = false,
  isLoading = false,
  overscan = 200,
  getRowKey,
  skeletons: Skeletons,
}: VirtualTableProps<T>) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((col, idx) => (
              <TableCell key={idx}>{col.header}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell colSpan={columns.length} sx={{ p: 0, border: 0 }}>
              <LoadingTransition
                loading={isLoading && data.length === 0}
                fallback={<Stack spacing={1} sx={{ p: 2 }}><Skeletons count={5} /></Stack>}
              >
                <Virtuoso
                  data={data}
                  itemContent={(index, item) => (
                    <TableRow key={getRowKey ? getRowKey(item, index) : index}>
                      {columns.map((col, idx) => (
                        <TableCell key={idx}>{col.render(item)}</TableCell>
                      ))}
                    </TableRow>
                  )}
                  endReached={() => hasNextPage && loadMore?.()}
                  overscan={overscan}
                />
              </LoadingTransition>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
