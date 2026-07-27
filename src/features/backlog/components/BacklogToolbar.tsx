import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  TextField,
} from "@mui/material";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import type { BacklogFilters } from "@features/backlog/types";

interface Props {
  filters: BacklogFilters;
  onChange: (filters: BacklogFilters) => void;
  onCreate?: () => void;
}
export const BacklogToolbar = ({ filters, onChange, onCreate }: Props) => {
  const { t } = useTranslation(NAMESPACES.backlog);
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.25,
        flexWrap: "wrap",
        alignItems: "center",
        "& > *": { minHeight: 40 },
      }}
    >
      <TextField
        size="small"
        placeholder={t("toolbar.search")}
        value={filters.search}
        onChange={(event) =>
          onChange({ ...filters, search: event.target.value })
        }
        sx={{ flex: { xs: "1 0 100%", sm: "1 1 280px" } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={17} />
              </InputAdornment>
            ),
          },
        }}
      />
      <TextField
        select
        size="small"
        label={t("toolbar.priority")}
        value={filters.priority}
        onChange={(event) =>
          onChange({
            ...filters,
            priority: event.target.value as BacklogFilters["priority"],
          })
        }
        sx={{
          flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 auto" },
          minWidth: { sm: 135 },
        }}
      >
        <MenuItem value="all">{t("toolbar.allPriorities")}</MenuItem>
        <MenuItem value="urgent">{t("priority.urgent")}</MenuItem>
        <MenuItem value="high">{t("priority.high")}</MenuItem>
        <MenuItem value="medium">{t("priority.medium")}</MenuItem>
        <MenuItem value="low">{t("priority.low")}</MenuItem>
      </TextField>
      <TextField
        select
        size="small"
        label={t("toolbar.status")}
        value={filters.status}
        onChange={(event) =>
          onChange({
            ...filters,
            status: event.target.value as BacklogFilters["status"],
          })
        }
        sx={{
          flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 auto" },
          minWidth: { sm: 140 },
        }}
      >
        <MenuItem value="all">{t("toolbar.allStatuses")}</MenuItem>
        <MenuItem value="backlog">{t("status.backlog")}</MenuItem>
        <MenuItem value="todo">{t("status.todo")}</MenuItem>
        <MenuItem value="in_progress">{t("status.in_progress")}</MenuItem>
        <MenuItem value="review">{t("status.review")}</MenuItem>
        <MenuItem value="done">{t("status.done")}</MenuItem>
      </TextField>
      {(filters.search ||
        filters.priority !== "all" ||
        filters.status !== "all") && (
        <Button
          size="small"
          startIcon={<SlidersHorizontal size={16} />}
          onClick={() =>
            onChange({ search: "", priority: "all", status: "all" })
          }
        >
          {t("toolbar.reset")}
        </Button>
      )}
      {onCreate && (
        <Button
          variant="contained"
          startIcon={<Plus size={17} />}
          onClick={onCreate}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          {t("toolbar.create")}
        </Button>
      )}
    </Box>
  );
};
