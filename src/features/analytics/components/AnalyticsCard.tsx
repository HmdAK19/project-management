import type { ReactNode } from "react";

import { Box, Card, Typography } from "@mui/material";

import { componentStyles } from "./AnalyticsCard.styles";

interface Props {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}

export const AnalyticsCard = ({ title, subtitle, action, children }: Props) => (
  <Card component="section" sx={componentStyles.root}>
    <Box sx={componentStyles.header}>
      <div>
        <Typography variant="h6">{title}</Typography>
        {subtitle && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={componentStyles.descriptionText}
          >
            {subtitle}
          </Typography>
        )}
      </div>
      {action}
    </Box>
    {children}
  </Card>
);
