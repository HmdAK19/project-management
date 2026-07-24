import { Avatar, Box, MenuItem, TextField, Typography } from "@mui/material";
import { useProjectMembers } from "@features/members/hooks";
interface Props { projectId: string; value?: string; onChange: (userId?: string) => void; label?: string; disabled?: boolean; }
export const MemberSelect = ({ projectId, value = "", onChange, label = "Assignee", disabled }: Props) => {
  const { data, isLoading } = useProjectMembers(projectId, { loadAll: true });
  const members = data?.pages.flatMap((page) => page.data) ?? [];
  return <TextField select fullWidth label={label} value={value} disabled={disabled || isLoading} onChange={(event) => onChange(event.target.value || undefined)}><MenuItem value=""><Typography color="text.secondary">Unassigned</Typography></MenuItem>{members.map((member) => <MenuItem key={member.id} value={member.userId}><Box sx={{ display: "flex", gap: 1, alignItems: "center" }}><Avatar sx={{ width: 25, height: 25, fontSize: 10, bgcolor: member.user.color }}>{member.user.avatar}</Avatar><Box><Typography variant="body2">{member.user.name}</Typography><Typography variant="caption" color="text.secondary">{member.role === "ADMIN" ? "Admin" : `${Math.max(0, member.workload - member.completed)} open tasks`}</Typography></Box></Box></MenuItem>)}</TextField>;
};
