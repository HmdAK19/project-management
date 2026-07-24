import { Box, Typography, useTheme } from "@mui/material";
import type { AnalyticsComparisonPoint } from "@features/analytics/types";

interface Props { data: AnalyticsComparisonPoint[]; primaryLabel: string; secondaryLabel?: string; empty: string; }
const pathFor = (values: number[], max: number) => values.map((value, index) => `${index ? "L" : "M"} ${(index / Math.max(values.length - 1, 1)) * 100} ${92 - (value / max) * 76}`).join(" ");

export const LineComparisonChart = ({ data, primaryLabel, secondaryLabel, empty }: Props) => {
  const theme = useTheme();
  if (!data.length) return <Typography color="text.secondary" sx={{ py: 8, textAlign: "center" }}>{empty}</Typography>;
  const max = Math.max(...data.flatMap((item) => [item.primary, item.secondary ?? 0]), 1);
  return <Box sx={{ mt: 3, overflowX: "auto" }}>
    <Box sx={{ minWidth: 430 }}>
      <svg viewBox="0 0 100 105" width="100%" height="230" preserveAspectRatio="none" role="img" aria-label={primaryLabel}>
        {[16, 35, 54, 73, 92].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke={theme.palette.divider} strokeWidth=".45"/>)}
        {data[0]?.secondary !== undefined && <path d={pathFor(data.map((item) => item.secondary ?? 0), max)} fill="none" stroke="#8B5CF6" strokeWidth="2.2" vectorEffect="non-scaling-stroke"/>}
        <path d={pathFor(data.map((item) => item.primary), max)} fill="none" stroke="#10B981" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
      </svg>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: -1 }}>{data.map((item) => <Typography key={item.label} variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 70 }}>{item.label}</Typography>)}</Box>
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Typography variant="caption"><Box component="span" sx={{ display: "inline-block", width: 9, height: 9, borderRadius: 9, bgcolor: "#10B981", me: .75 }}/>{primaryLabel}</Typography>
        {secondaryLabel && <Typography variant="caption"><Box component="span" sx={{ display: "inline-block", width: 9, height: 9, borderRadius: 9, bgcolor: "#8B5CF6", me: .75 }}/>{secondaryLabel}</Typography>}
      </Box>
    </Box>
  </Box>;
};
