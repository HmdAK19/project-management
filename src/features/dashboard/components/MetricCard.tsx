import type { ReactNode } from "react";

import { Box, Card, Typography } from "@mui/material";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { componentStyles } from "./MetricCard.styles";

interface MetricCardProps {
  label: string;
  value: string;
  helper: string;
  trend?: number;
  icon: ReactNode;
  tone: "primary" | "success" | "warning" | "error";
}

export const MetricCard = ({
  label,
  value,
  helper,
  trend,
  icon,
  tone,
}: MetricCardProps) => (
  <Card sx={componentStyles.root}>
    <Box sx={componentStyles.splitContentRow}>
      <Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={componentStyles.descriptionText}
        >
          {label}
        </Typography>
        <Typography component="p" sx={componentStyles.description}>
          {value}
        </Typography>
      </Box>
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          width: 42,
          height: 42,
          borderRadius: 2.5,
          color: `${tone}.main`,
          bgcolor: `${tone}.lighter`,
        }}
      >
        {icon}
      </Box>
    </Box>
    <Box sx={componentStyles.alignedContentRow}>
      {trend !== undefined && (
        <Box
          component="span"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.25,
            color: trend >= 0 ? "success.dark" : "error.main",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {trend >= 0 ? (
            <ArrowUpRight size={14} />
          ) : (
            <ArrowDownRight size={14} />
          )}{" "}
          {Math.abs(trend)}٪
        </Box>
      )}
      <Typography variant="caption" color="text.secondary">
        {helper}
      </Typography>
    </Box>
  </Card>
);
