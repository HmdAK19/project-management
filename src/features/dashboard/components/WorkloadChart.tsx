import { Box, Card, Typography } from "@mui/material";
import type { DashboardMetrics } from "@features/dashboard/types";
import { componentStyles } from "./WorkloadChart.styles";

interface WorkloadChartProps {
  data: DashboardMetrics["byStatus"];
  labels: Record<string, string>;
  title: string;
  subtitle: string;
}
const COLORS = ["#8B5CF6", "#3B82F6", "#06B6D4", "#F59E0B", "#10B981"];

export const WorkloadChart = ({
  data,
  labels,
  title,
  subtitle,
}: WorkloadChartProps) => {
  const max = Math.max(...data.map((item) => item.count), 1);
  return (
    <Card component="section" sx={componentStyles.root}>
      <Typography variant="h6">{title}</Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={componentStyles.primaryDescriptionText}
      >
        {subtitle}
      </Typography>
      <Box sx={componentStyles.sectionHeader} role="img" aria-label={title}>
        {data.map((item, index) => (
          <Box key={item.status} sx={componentStyles.verticalLayout}>
            <Typography
              variant="caption"
              sx={componentStyles.secondaryDescriptionText}
            >
              {item.count}
            </Typography>
            <Box
              sx={{
                width: "min(100%, 46px)",
                height: `${Math.max((item.count / max) * 150, 8)}px`,
                borderRadius: "9px 9px 3px 3px",
                bgcolor: COLORS[index],
                transition: "height 500ms ease",
              }}
            />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={componentStyles.descriptionText}
            >
              {labels[item.status]}
            </Typography>
          </Box>
        ))}
      </Box>
    </Card>
  );
};
