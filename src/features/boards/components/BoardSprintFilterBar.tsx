import { Box, Chip, MenuItem, Select, Stack, Typography } from "@mui/material";
import { CalendarRange, Filter } from "lucide-react";
import type { Sprint } from "@features/sprints/types";
import type { BoardSprintFilter } from "@features/boards/domain/filterBoardBySprint";

interface BoardSprintFilterBarProps {
  value: BoardSprintFilter;
  sprints: Sprint[];
  visibleCount: number;
  totalCount: number;
  onChange: (value: BoardSprintFilter) => void;
}

export const BoardSprintFilterBar = ({
  value,
  sprints,
  visibleCount,
  totalCount,
  onChange,
}: BoardSprintFilterBarProps) => {
  const activeSprint = sprints.find((sprint) => sprint.status === "active");
  const availableSprints = sprints.filter(
    (sprint) => sprint.status !== "completed",
  );

  return (
    <Box
      sx={{
        px: { xs: 1.25, sm: 2, md: 3 },
        py: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 1,
        borderTop: 1,
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center">
        <Filter size={17} />
        <Box>
          <Typography variant="body2" fontWeight={700}>
            Sprint view
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            Filter planning context without changing task status.
          </Typography>
        </Box>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{
          minWidth: 0,
          flex: { xs: 1, sm: "none" },
          justifyContent: "flex-end",
        }}
      >
        <Select
          size="small"
          value={value}
          onChange={(event) =>
            onChange(event.target.value as BoardSprintFilter)
          }
          sx={{
            minWidth: { xs: 0, sm: 210 },
            maxWidth: 260,
            flex: { xs: 1, sm: "none" },
          }}
          startAdornment={
            <CalendarRange size={16} style={{ marginInlineEnd: 8 }} />
          }
          aria-label="Filter board by sprint"
        >
          <MenuItem value="all">All board tasks</MenuItem>
          <MenuItem value="backlog">Backlog · Unscheduled</MenuItem>
          <MenuItem value="active" disabled={!activeSprint}>
            Active sprint
            {activeSprint ? ` · ${activeSprint.name}` : " · None"}
          </MenuItem>
          {availableSprints.map((sprint) => (
            <MenuItem key={sprint.id} value={`sprint:${sprint.id}`}>
              {sprint.name} · {sprint.status}
            </MenuItem>
          ))}
        </Select>
        <Chip
          size="small"
          label={`${visibleCount} / ${totalCount}`}
          color={value === "all" ? "default" : "primary"}
          sx={{ fontWeight: 700 }}
        />
      </Stack>
    </Box>
  );
};
