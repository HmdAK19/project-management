import { Box, Button, InputAdornment, MenuItem, TextField } from "@mui/material";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import type { BacklogFilters } from "@features/backlog/domain/filterBacklogTasks";

interface Props { filters: BacklogFilters; onChange: (filters: BacklogFilters) => void; onCreate: () => void; }
export const BacklogToolbar = ({ filters, onChange, onCreate }: Props) => <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap", alignItems: "center", "& > *": { minHeight: 40 } }}>
  <TextField size="small" placeholder="Search by key, title or description" value={filters.search} onChange={(event) => onChange({ ...filters, search: event.target.value })} sx={{ flex: { xs: "1 0 100%", sm: "1 1 280px" } }} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search size={17} /></InputAdornment> } }} />
  <TextField select size="small" label="Priority" value={filters.priority} onChange={(event) => onChange({ ...filters, priority: event.target.value as BacklogFilters["priority"] })} sx={{ flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 auto" }, minWidth: { sm: 135 } }}><MenuItem value="all">All priorities</MenuItem><MenuItem value="urgent">Urgent</MenuItem><MenuItem value="high">High</MenuItem><MenuItem value="medium">Medium</MenuItem><MenuItem value="low">Low</MenuItem></TextField>
  <TextField select size="small" label="Status" value={filters.status} onChange={(event) => onChange({ ...filters, status: event.target.value as BacklogFilters["status"] })} sx={{ flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 auto" }, minWidth: { sm: 140 } }}><MenuItem value="all">All statuses</MenuItem><MenuItem value="backlog">Backlog</MenuItem><MenuItem value="todo">To do</MenuItem><MenuItem value="in_progress">In progress</MenuItem><MenuItem value="review">Review</MenuItem><MenuItem value="done">Done</MenuItem></TextField>
  {(filters.search || filters.priority !== "all" || filters.status !== "all") && <Button size="small" startIcon={<SlidersHorizontal size={16} />} onClick={() => onChange({ search: "", priority: "all", status: "all" })}>Reset</Button>}
  <Button variant="contained" startIcon={<Plus size={17} />} onClick={onCreate} sx={{ width: { xs: "100%", sm: "auto" } }}>Create task</Button>
</Box>;
