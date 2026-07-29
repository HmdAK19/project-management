import { Box, Card, Chip, Typography } from "@mui/material";
import type { DashboardMetrics } from "@features/dashboard/types";
import { componentStyles } from "./ProgressRing.styles";

interface ProgressRingProps {
  value: number;
  priorities: DashboardMetrics["byPriority"];
  copy: {
    title: string;
    subtitle: string;
    complete: string;
    priorities: Record<string, string>;
  };
}
const COLORS: Record<string, string> = {
  urgent: "error.main",
  high: "warning.main",
  medium: "info.main",
  low: "success.main",
};
export const ProgressRing = ({
  value,
  priorities,
  copy,
}: ProgressRingProps) => (
  <Card component="section" sx={componentStyles.root}>
    <Typography variant="h6">{copy.title}</Typography>
    <Typography
      variant="body2"
      color="text.secondary"
      sx={componentStyles.descriptionText}
    >
      {copy.subtitle}
    </Typography>
    <Box sx={componentStyles.alignedContentRow}>
      <Box
        sx={{
          width: 148,
          height: 148,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          background: `conic-gradient(#10B981 ${value * 3.6}deg, rgba(127,127,127,.14) 0)`,
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 13,
            borderRadius: "50%",
            bgcolor: "background.paper",
          },
        }}
      >
        <Box sx={componentStyles.centeredContent}>
          <Typography sx={componentStyles.metricValue}>{value}٪</Typography>
          <Typography variant="caption" color="text.secondary">
            {copy.complete}
          </Typography>
        </Box>
      </Box>
      <Box sx={componentStyles.contentGrid}>
        {priorities.map((item) => (
          <Box key={item.priority} sx={componentStyles.splitContentRow}>
            <Chip
              size="small"
              label={copy.priorities[item.priority]}
              sx={{
                bgcolor: COLORS[item.priority],
                color: "white",
                fontWeight: 700,
                minWidth: 70,
              }}
            />
            <Typography fontWeight={800}>{item.count}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  </Card>
);
