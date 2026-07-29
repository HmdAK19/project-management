import { Box, Typography } from "@mui/material";
import type { AnalyticsSnapshot } from "@features/analytics";
import { componentStyles } from "./StatusDonut.styles";

interface Props {
  data: AnalyticsSnapshot["status"];
  labels: Record<string, string>;
  totalLabel: string;
}
const colors = ["#64748B", "#3B82F6", "#06B6D4", "#F59E0B", "#10B981"];

export const StatusDonut = ({ data, labels, totalLabel }: Props) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cursor = 0;
  const gradient = data
    .map((item, index) => {
      const start = cursor;
      cursor += total ? (item.value / total) * 100 : 0;
      return `${colors[index]} ${start}% ${cursor}%`;
    })
    .join(",");

  return (
    <Box sx={componentStyles.root}>
      <Box
        sx={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: total
            ? `conic-gradient(${gradient})`
            : "rgba(127,127,127,.12)",
          position: "relative",
          display: "grid",
          placeItems: "center",
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 17,
            borderRadius: "50%",
            bgcolor: "background.paper",
          },
        }}
      >
        <Box sx={componentStyles.centeredContent}>
          <Typography sx={componentStyles.metricValue}>{total}</Typography>
          <Typography variant="caption" color="text.secondary">
            {totalLabel}
          </Typography>
        </Box>
      </Box>
      <Box sx={componentStyles.contentGrid}>
        {data.map((item, index) => (
          <Box key={item.key} sx={componentStyles.splitContentRow}>
            <Typography variant="caption" color="text.secondary">
              <Box
                component="span"
                sx={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  bgcolor: colors[index],
                  me: 0.75,
                }}
              />
              {labels[item.key]}
            </Typography>
            <Typography variant="caption" fontWeight={800}>
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
