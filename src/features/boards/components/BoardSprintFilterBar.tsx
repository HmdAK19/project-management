import { Box, Chip, MenuItem, Select, Stack, Typography } from "@mui/material";
import { CalendarRange, Filter } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { Sprint } from "@features/sprints";
import type { BoardSprintFilter } from "@features/boards/types";
import { componentStyles } from "./BoardSprintFilterBar.styles";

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
  const { t } = useTranslation(NAMESPACES.board);
  const activeSprint = sprints.find((sprint) => sprint.status === "active");
  const availableSprints = sprints.filter(
    (sprint) => sprint.status !== "completed",
  );

  return (
    <Box sx={componentStyles.root}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Filter size={17} />
        <Box>
          <Typography variant="body2" fontWeight={700}>
            {t("filter.title")}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={componentStyles.title}
          >
            {t("filter.description")}
          </Typography>
        </Box>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={componentStyles.descriptionGroup}
      >
        <Select
          size="small"
          value={value}
          onChange={(event) =>
            onChange(event.target.value as BoardSprintFilter)
          }
          sx={componentStyles.ariaSelect}
          startAdornment={
            <Box
              component={CalendarRange}
              size={16}
              sx={componentStyles.selectIcon}
            />
          }
          aria-label={t("filter.aria")}
        >
          <MenuItem value="all">{t("filter.all")}</MenuItem>
          <MenuItem value="backlog">{t("filter.backlog")}</MenuItem>
          <MenuItem value="active" disabled={!activeSprint}>
            {t("filter.active")}
            {activeSprint
              ? ` ? ${activeSprint.name}`
              : ` ? ${t("filter.none")}`}
          </MenuItem>
          {availableSprints.map((sprint) => (
            <MenuItem key={sprint.id} value={`sprint:${sprint.id}`}>
              {sprint.name} ? {t(`filter.status.${sprint.status}`)}
            </MenuItem>
          ))}
        </Select>
        <Chip
          size="small"
          label={`${visibleCount} / ${totalCount}`}
          color={value === "all" ? "default" : "primary"}
          sx={componentStyles.statusBadge}
        />
      </Stack>
    </Box>
  );
};
