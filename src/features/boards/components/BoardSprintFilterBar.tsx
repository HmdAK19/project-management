import { Box, Chip, MenuItem, Select, Stack, Typography } from "@mui/material";
import { CalendarRange, Filter } from "lucide-react";
import type { Sprint } from "@features/sprints/types";
import type { BoardSprintFilter } from "@features/boards/domain/filterBoardBySprint";

interface Props { value: BoardSprintFilter; sprints: Sprint[]; visibleCount: number; totalCount: number; onChange: (value: BoardSprintFilter) => void; }
export const BoardSprintFilterBar = ({ value, sprints, visibleCount, totalCount, onChange }: Props) => {
  const active = sprints.find((sprint) => sprint.status === "active");
  return <Box sx={{ px: { xs: 2, md: 3 }, py: 1.25, display: "flex", alignItems: { xs: "stretch", sm: "center" }, justifyContent: "space-between", flexDirection: { xs: "column", sm: "row" }, gap: 1.25, borderBottom: 1, borderColor: "divider", bgcolor: "background.paper" }}>
    <Stack direction="row" spacing={1} alignItems="center"><Filter size={17}/><Box><Typography variant="body2" fontWeight={700}>Sprint view</Typography><Typography variant="caption" color="text.secondary">Filter planning context without changing task status.</Typography></Box></Stack>
    <Stack direction="row" spacing={1} alignItems="center"><Select size="small" value={value} onChange={(event) => onChange(event.target.value as BoardSprintFilter)} sx={{ minWidth: 210 }} startAdornment={<CalendarRange size={16} style={{ marginRight: 8 }} />}><MenuItem value="all">All board tasks</MenuItem><MenuItem value="backlog">Backlog · Unscheduled</MenuItem><MenuItem value="active" disabled={!active}>Active sprint{active ? ` · ${active.name}` : " · None"}</MenuItem>{sprints.filter((sprint) => sprint.status !== "completed").map((sprint) => <MenuItem key={sprint.id} value={`sprint:${sprint.id}`}>{sprint.name} · {sprint.status}</MenuItem>)}</Select><Chip size="small" label={`${visibleCount} / ${totalCount} tasks`} color={value === "all" ? "default" : "primary"}/></Stack>
  </Box>;
};
