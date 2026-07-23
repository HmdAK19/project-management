import { Box, Button, ButtonGroup, InputAdornment, MenuItem, TextField, ToggleButton, ToggleButtonGroup, Tooltip } from "@mui/material";
import { CalendarDays, Filter, Search } from "lucide-react";
import type { TimelineFilter, TimelineScale } from "@features/timeline/types";
import type { ProjectMember } from "@features/members/types";

interface Props { scale: TimelineScale; filter: TimelineFilter; query: string; assigneeId: string; members: ProjectMember[]; onAssigneeChange: (value: string) => void; onScaleChange: (value: TimelineScale) => void; onFilterChange: (value: TimelineFilter) => void; onQueryChange: (value: string) => void; onToday: () => void; }

export const TimelineToolbar = ({ scale, filter, query, assigneeId, members, onAssigneeChange, onScaleChange, onFilterChange, onQueryChange, onToday }: Props) => (
  <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", p: 1.5, borderBottom: 1, borderColor: "divider" }}>
    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", minWidth: 0, flex: 1, "& .MuiButtonGroup-root": { maxWidth: "100%" } }}>
      <TextField size="small" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search tasks..." slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search size={17} /></InputAdornment> } }} sx={{ width: { xs: "100%", sm: 230 } }} />
      <ButtonGroup
        size="small"
        variant="outlined"
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          "& .MuiButton-root": { borderRadius: 0 },
          "& .MuiButtonGroup-firstButton": {
            borderStartStartRadius: "inherit",
            borderEndStartRadius: "inherit",
          },
          "& .MuiButtonGroup-lastButton": {
            borderStartEndRadius: "inherit",
            borderEndEndRadius: "inherit",
          },
        }}
      >
        {(["all", "active", "overdue", "completed"] as TimelineFilter[]).map((value) => <Button key={value} variant={filter === value ? "contained" : "outlined"} onClick={() => onFilterChange(value)} startIcon={value === "all" ? <Filter size={15} /> : undefined}>{value[0].toUpperCase() + value.slice(1)}</Button>)}
      </ButtonGroup>
      <TextField select size="small" value={assigneeId} onChange={(event) => onAssigneeChange(event.target.value)} sx={{ minWidth: 145 }}><MenuItem value="all">All assignees</MenuItem><MenuItem value="unassigned">Unassigned</MenuItem>{members.map((member) => <MenuItem key={member.id} value={member.userId}>{member.user.name}</MenuItem>)}</TextField>
    </Box>
    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", width: { xs: "100%", sm: "auto" }, justifyContent: { xs: "space-between", sm: "flex-end" } }}>
      <Tooltip title="Jump to today"><Button size="small" variant="outlined" onClick={onToday} startIcon={<CalendarDays size={16} />}>Today</Button></Tooltip>
      <ToggleButtonGroup exclusive size="small" value={scale} onChange={(_event, value: TimelineScale | null) => value && onScaleChange(value)}>
        <ToggleButton value="day">Day</ToggleButton><ToggleButton value="week">Week</ToggleButton><ToggleButton value="month">Month</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  </Box>
);
