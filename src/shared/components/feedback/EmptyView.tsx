import type { ReactNode } from "react";

import { Box, Typography } from "@mui/material";

import { componentStyles } from "./EmptyView.styles";

export interface EmptyViewProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  action?: ReactNode;
  size?: "sm" | "md" | "lg";
}

export const EmptyView = ({
  icon,
  title = "موردی یافت نشد",
  description,
  action,
  size = "md",
}: EmptyViewProps) => {
  const iconSize = {
    sm: 40,
    md: 60,
    lg: 80,
  }[size];

  return (
    <Box
      textAlign="center"
      py={4}
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap={2}
    >
      {icon && (
        <Box
          sx={{
            width: iconSize,
            height: iconSize,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "& svg": {
              width: iconSize,
              height: iconSize,
            },
          }}
        >
          {icon}
        </Box>
      )}

      <Typography variant="h6">{title}</Typography>

      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={componentStyles.root}
        >
          {description}
        </Typography>
      )}

      {action && <Box mt={2}>{action}</Box>}
    </Box>
  );
};
