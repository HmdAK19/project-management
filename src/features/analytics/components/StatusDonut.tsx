import { Box, Typography } from "@mui/material";
import type { AnalyticsSnapshot } from "../domain/projectAnalytics";

interface Props { data: AnalyticsSnapshot["status"]; labels: Record<string, string>; totalLabel: string; }
const colors = ["#64748B", "#3B82F6", "#06B6D4", "#F59E0B", "#10B981"];
export const StatusDonut = ({ data, labels, totalLabel }: Props) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cursor = 0;
  const gradient = data.map((item, index) => {
    const start = cursor; cursor += total ? (item.value / total) * 100 : 0;
    return `${colors[index]} ${start}% ${cursor}%`;
  }).join(",");
  return <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 3 }}>
    <Box sx={{ width: 150, height: 150, borderRadius: "50%", background: total ? `conic-gradient(${gradient})` : "rgba(127,127,127,.12)", position: "relative", display: "grid", placeItems: "center", "&::after": { content: '""', position: "absolute", inset: 17, borderRadius: "50%", bgcolor: "background.paper" } }}>
      <Box sx={{ zIndex: 1, textAlign: "center" }}><Typography sx={{ fontSize: 25, fontWeight: 800 }}>{total}</Typography><Typography variant="caption" color="text.secondary">{totalLabel}</Typography></Box>
    </Box>
    <Box sx={{ display: "grid", gap: 1.1, flex: 1, minWidth: 150 }}>{data.map((item, index) => <Box key={item.key} sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}><Typography variant="caption" color="text.secondary"><Box component="span" sx={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, bgcolor: colors[index], me: .75 }}/>{labels[item.key]}</Typography><Typography variant="caption" fontWeight={800}>{item.value}</Typography></Box>)}</Box>
  </Box>;
};
