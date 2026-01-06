import { Stack } from "@mui/material";

import {
  ColumnCard,
  ColumnSkeleton,
  AddColumnInline,
} from "@features/columns/components";
import { ErrorView } from "@shared/components";
import type { GetColumnsResponse } from "@features/columns/types";
import type { ApiError } from "@shared/api/types";

type ColumnsProps = {
  columns: GetColumnsResponse | undefined;
  loading: boolean;
  error: Error | ApiError | null;
};

export const Columns = ({ columns, error, loading }: ColumnsProps) => {
  if (error)
    return (
      <ErrorView description="خطایی در لود کردن لیست ستون‌ها رخ داده است" />
    );

  if (loading)
    return (
      <Stack direction="row" spacing={2} sx={{ minHeight: 500 }}>
        {Array.from({ length: 3 }).map((_, index) => (
          <ColumnSkeleton key={index} />
        ))}
      </Stack>
    );

  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ overflowX: "auto", minHeight: 500 }}
    >
      {columns?.map((col) => (
        <ColumnCard key={col.id} column={col} />
      ))}
      <AddColumnInline />
    </Stack>
  );
};
