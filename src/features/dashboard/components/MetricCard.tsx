import type { ReactNode } from "react";
import { Box, Card, Typography } from "@mui/material";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

interface MetricCardProps { label: string; value: string; helper: string; trend?: number; icon: ReactNode; tone: "primary" | "success" | "warning" | "error"; }

export const MetricCard = ({ label, value, helper, trend, icon, tone }: MetricCardProps) => (
  <Card sx={{ p: { xs: 2, md: 2.5 }, height: "100%", minHeight: 146, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2 }}>
      <Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, fontSize: 13 }}>{label}</Typography>
        <Typography component="p" sx={{ mt: .75, fontSize: { xs: 25, lg: 29 }, lineHeight: 1.2, fontWeight: 800 }}>{value}</Typography>
      </Box>
      <Box sx={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 2.5, color: `${tone}.main`, bgcolor: `${tone}.lighter` }}>{icon}</Box>
    </Box>
    <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", columnGap: .75, rowGap: .25, mt: 2.25, minHeight: 22 }}>
      {trend !== undefined && <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: .25, color: trend >= 0 ? "success.dark" : "error.main", fontSize: 12, fontWeight: 700 }}>{trend >= 0 ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {Math.abs(trend)}٪</Box>}
      <Typography variant="caption" color="text.secondary">{helper}</Typography>
    </Box>
  </Card>
);
