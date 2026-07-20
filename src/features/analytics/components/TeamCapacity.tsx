import { Avatar, Box, LinearProgress, Typography } from "@mui/material";
import type { AnalyticsSnapshot } from "../domain/projectAnalytics";
interface Props { data: AnalyticsSnapshot["assignees"]; empty: string; tasksLabel: string; }
export const TeamCapacity = ({ data, empty, tasksLabel }: Props) => <Box sx={{ mt: 2 }}>
  {!data.length ? <Typography color="text.secondary" sx={{ py: 7, textAlign: "center" }}>{empty}</Typography> : data.map((member) => <Box key={member.name} sx={{ display: "grid", gridTemplateColumns: "34px minmax(85px,1fr) minmax(100px,2fr) auto", alignItems: "center", gap: 1.25, py: 1.15 }}>
    <Avatar sx={{ width: 32, height: 32, fontSize: 12, bgcolor: "primary.lighter", color: "primary.main", fontWeight: 800 }}>{member.name.slice(0, 1)}</Avatar>
    <Typography variant="body2" noWrap sx={{ fontSize: 13, fontWeight: 700 }}>{member.name}</Typography>
    <LinearProgress variant="determinate" value={member.load} sx={{ height: 7, borderRadius: 9, bgcolor: "action.hover", "& .MuiLinearProgress-bar": { borderRadius: 9 } }}/>
    <Typography variant="caption" color="text.secondary">{member.total} {tasksLabel}</Typography>
  </Box>)}
</Box>;
