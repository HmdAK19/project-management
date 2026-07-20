import { Avatar, Box, Card, Chip, Divider, Typography } from "@mui/material";
import { Clock3 } from "lucide-react";
import type { SprintTask } from "@features/tasks/types";

type Item = SprintTask & { sprintName: string };
interface RecentWorkProps { items: Item[]; title: string; empty: string; statusLabels: Record<string, string>; }
export const RecentWork = ({ items, title, empty, statusLabels }: RecentWorkProps) => <Card component="section" sx={{ p: { xs: 2, md: 2.5 }, height: "100%" }}>
  <Typography variant="h6">{title}</Typography>
  <Box sx={{ mt: 1.5 }}>{items.length === 0 ? <Box sx={{ py: 6, textAlign: "center", color: "text.secondary" }}><Clock3 size={30}/><Typography variant="body2" sx={{ mt: 1 }}>{empty}</Typography></Box> : items.map((item, index) => <Box key={item.id}><Box sx={{ py: 1.5, display: "grid", gridTemplateColumns: "36px minmax(0,1fr) auto", alignItems: "center", gap: 1.25 }}><Avatar sx={{ width: 34, height: 34, fontSize: 13, bgcolor: "primary.lighter", color: "primary.main", fontWeight: 800 }}>{item.assigneeName?.slice(0, 1) ?? "؟"}</Avatar><Box sx={{ minWidth: 0 }}><Typography variant="body2" fontWeight={700} noWrap sx={{ fontSize: 13 }}>{item.title}</Typography><Typography variant="caption" color="text.secondary">{item.sprintName} · {item.assigneeName ?? "—"}</Typography></Box><Chip size="small" label={statusLabels[item.status]} variant="outlined" sx={{ fontSize: 10, fontWeight: 700 }}/></Box>{index < items.length - 1 && <Divider/>}</Box>)}</Box>
</Card>;
