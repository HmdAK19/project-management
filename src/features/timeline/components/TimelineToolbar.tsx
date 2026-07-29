import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import {
  Box,
  Button,
  ButtonGroup,
  InputAdornment,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/material";
import { CalendarDays, Filter, Search } from "lucide-react";
import type { TimelineFilter, TimelineScale } from "@features/timeline/types";
import type { ProjectMember } from "@features/members";
import { componentStyles } from "./TimelineToolbar.styles";

interface Props {
  scale: TimelineScale;
  filter: TimelineFilter;
  query: string;
  assigneeId: string;
  members: ProjectMember[];
  onAssigneeChange: (value: string) => void;
  onScaleChange: (value: TimelineScale) => void;
  onFilterChange: (value: TimelineFilter) => void;
  onQueryChange: (value: string) => void;
  onToday: () => void;
}

export const TimelineToolbar = ({
  scale,
  filter,
  query,
  assigneeId,
  members,
  onAssigneeChange,
  onScaleChange,
  onFilterChange,
  onQueryChange,
  onToday,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.timeline);
  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.searchContainer}>
        <TextField
          size="small"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t("toolbar.search")}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={17} />
                </InputAdornment>
              ),
            },
          }}
          sx={componentStyles.searchField}
        />
        <ButtonGroup
          size="small"
          variant="outlined"
          sx={componentStyles.buttonGroup}
        >
          {(["all", "active", "overdue", "completed"] as TimelineFilter[]).map(
            (value) => (
              <Button
                key={value}
                variant={filter === value ? "contained" : "outlined"}
                onClick={() => onFilterChange(value)}
                startIcon={value === "all" ? <Filter size={15} /> : undefined}
              >
                {value[0].toUpperCase() + value.slice(1)}
              </Button>
            ),
          )}
        </ButtonGroup>
        <TextField
          select
          size="small"
          value={assigneeId}
          onChange={(event) => onAssigneeChange(event.target.value)}
          sx={componentStyles.allAssigneesField}
        >
          <MenuItem value="all">{t("toolbar.allAssignees")}</MenuItem>
          <MenuItem value="unassigned">{t("toolbar.unassigned")}</MenuItem>
          {members.map((member) => (
            <MenuItem key={member.id} value={member.userId}>
              {member.user.name}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Box sx={componentStyles.todayTooltipContainer}>
        <Tooltip title={t("toolbar.todayTooltip")}>
          <Button
            size="small"
            variant="outlined"
            onClick={onToday}
            startIcon={<CalendarDays size={16} />}
          >
            {t("toolbar.today")}
          </Button>
        </Tooltip>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={scale}
          onChange={(_event, value: TimelineScale | null) =>
            value && onScaleChange(value)
          }
        >
          <ToggleButton value="day">{t("toolbar.day")}</ToggleButton>
          <ToggleButton value="week">{t("toolbar.week")}</ToggleButton>
          <ToggleButton value="month">{t("toolbar.month")}</ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
};
