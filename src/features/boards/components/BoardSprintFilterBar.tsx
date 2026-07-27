import { Box, Chip, MenuItem, Select, Stack, Typography } from "@mui/material";
import { CalendarRange, Filter } from "lucide-react";
import type { Sprint } from "@features/sprints/types";
import type { BoardSprintFilter } from "@features/boards/types";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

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
            {t("filter.title")}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            {t("filter.description")}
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
          aria-label={t("filter.aria")}
        >
          <MenuItem value="all">{t("filter.all")}</MenuItem>
          <MenuItem value="backlog">{t("filter.backlog")}</MenuItem>
          <MenuItem value="active" disabled={!activeSprint}>
            {t("filter.active")}
            {activeSprint ? ` ? ${activeSprint.name}` : ` ? ${t("filter.none")}`}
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
          sx={{ fontWeight: 700 }}
        />
      </Stack>
    </Box>
  );
};
