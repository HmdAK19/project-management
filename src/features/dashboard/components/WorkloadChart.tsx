import { Box, Card, Typography } from "@mui/material";
import type { DashboardMetrics } from "../domain/dashboardMetrics";

interface WorkloadChartProps { data: DashboardMetrics["byStatus"]; labels: Record<string, string>; title: string; subtitle: string; }
const COLORS = ["#8B5CF6", "#3B82F6", "#06B6D4", "#F59E0B", "#10B981"];

export const WorkloadChart = ({ data, labels, title, subtitle }: WorkloadChartProps) => {
  const max = Math.max(...data.map((item) => item.count), 1);
  return <Card component="section" sx={{ p: { xs: 2, md: 2.5 }, height: "100%" }}>
    <Typography variant="h6">{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ fontSize: 13 }}>{subtitle}</Typography>
    <Box sx={{ mt: 3, height: 210, display: "flex", alignItems: "stretch", gap: { xs: 1, sm: 2 }, borderBottom: 1, borderColor: "divider" }} role="img" aria-label={title}>
      {data.map((item, index) => <Box key={item.status} sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 1 }}>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>{item.count}</Typography>
        <Box sx={{ width: "min(100%, 46px)", height: `${Math.max((item.count / max) * 150, 8)}px`, borderRadius: "9px 9px 3px 3px", bgcolor: COLORS[index], transition: "height 500ms ease" }} />
        <Typography variant="caption" color="text.secondary" sx={{ pb: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "100%" }}>{labels[item.status]}</Typography>
      </Box>)}
    </Box>
  </Card>;
};
