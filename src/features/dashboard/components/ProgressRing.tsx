import { Box, Card, Chip, Typography } from "@mui/material";
import type { DashboardMetrics } from "../domain/dashboardMetrics";

interface ProgressRingProps { value: number; priorities: DashboardMetrics["byPriority"]; copy: { title: string; subtitle: string; complete: string; priorities: Record<string, string> }; }
const COLORS: Record<string, string> = { urgent: "error.main", high: "warning.main", medium: "info.main", low: "success.main" };
export const ProgressRing = ({ value, priorities, copy }: ProgressRingProps) => (
  <Card component="section" sx={{ p: { xs: 2, md: 2.5 }, height: "100%" }}>
    <Typography variant="h6">{copy.title}</Typography><Typography variant="body2" color="text.secondary" sx={{ fontSize: 13 }}>{copy.subtitle}</Typography>
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 3, mt: 3 }}>
      <Box sx={{ width: 148, height: 148, borderRadius: "50%", display: "grid", placeItems: "center", background: `conic-gradient(#10B981 ${value * 3.6}deg, rgba(127,127,127,.14) 0)`, position: "relative", "&::after": { content: '""', position: "absolute", inset: 13, borderRadius: "50%", bgcolor: "background.paper" } }}>
        <Box sx={{ zIndex: 1, textAlign: "center" }}><Typography sx={{ fontSize: 28, fontWeight: 800 }}>{value}٪</Typography><Typography variant="caption" color="text.secondary">{copy.complete}</Typography></Box>
      </Box>
      <Box sx={{ display: "grid", gap: 1.25, minWidth: 140 }}>{priorities.map((item) => <Box key={item.priority} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 3 }}><Chip size="small" label={copy.priorities[item.priority]} sx={{ bgcolor: COLORS[item.priority], color: "white", fontWeight: 700, minWidth: 70 }}/><Typography fontWeight={800}>{item.count}</Typography></Box>)}</Box>
    </Box>
  </Card>
);
