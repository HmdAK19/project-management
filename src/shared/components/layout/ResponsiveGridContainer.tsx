import type { BreakpointValues } from "@/shared/types";
import { Box } from "@mui/material";
import type { SxProps } from "@mui/material";

type ResponsiveGridContainerProps = {
  isWrap?: boolean;
  columns: BreakpointValues;
  children?: React.ReactNode;
  sx?: SxProps;
};

const wrapStyle = {
  display: "flex",
  flexWrap: "wrap",
};

export const ResponsiveGridContainer = ({
  isWrap = false,
  columns,
  children,
  sx,
  ...otherProps
}: ResponsiveGridContainerProps) => {
  const noWrapStyle = {
    display: "grid",
    gridTemplateColumns: {
      xs: `repeat(${columns.xs}, 1fr)`,
      sm: columns.sm ? `repeat(${columns.sm}, 1fr)` : undefined,
      md: columns.md ? `repeat(${columns.md}, 1fr)` : undefined,
      lg: columns.lg ? `repeat(${columns.lg}, 1fr)` : undefined,
      xl: columns.xl ? `repeat(${columns.xl}, 1fr)` : undefined,
    },
  };

  const displayStyle: SxProps = isWrap ? wrapStyle : noWrapStyle;

  return (
    <Box
      sx={{
        ...displayStyle,
        gap: 2,
        ...sx,
      }}
      {...otherProps}
    >
      {children}
    </Box>
  );
};
