import {
  Box,
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { ArrowUpDown, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type {
  IssueFilters,
  IssueLocation,
  IssueSort,
} from "@features/issues/types";
import type { TaskPriority, TaskStatus } from "@features/tasks/types";
import type { ProjectMember } from "@features/members/types";

interface Props {
  filters: IssueFilters;
  members: ProjectMember[];
  onChange: (next: IssueFilters) => void;
}
export const IssueFiltersBar = ({ filters, members, onChange }: Props) => {
  const { t } = useTranslation(NAMESPACES.issues);
  const update = <Key extends keyof IssueFilters>(
    key: Key,
    value: IssueFilters[Key],
  ) => onChange({ ...filters, [key]: value });
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        flexWrap: "wrap",
        p: 1.5,
        borderBottom: 1,
        borderColor: "divider",
        "& .MuiFormControl-root": {
          flex: { xs: "1 1 calc(50% - 8px)", sm: "0 1 auto" },
        },
      }}
    >
      <TextField
        size="small"
        value={filters.query}
        onChange={(event) => update("query", event.target.value)}
        placeholder={t("filters.search")}
        sx={{ minWidth: { xs: "100%", md: 320 }, flex: { md: 1 } }}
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
      <FormControl size="small">
        <Select
          value={filters.status}
          onChange={(event) =>
            update("status", event.target.value as TaskStatus | "all")
          }
          sx={{ minWidth: 125 }}
        >
          {(
            ["all", "backlog", "todo", "in_progress", "review", "done"] as const
          ).map((value) => (
            <MenuItem key={value} value={value}>
              {t("filters.statusOption", { value: t(`status.${value}`) })}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl size="small">
        <Select
          value={filters.priority}
          onChange={(event) =>
            update("priority", event.target.value as TaskPriority | "all")
          }
          sx={{ minWidth: 120 }}
        >
          {(["all", "urgent", "high", "medium", "low"] as const).map(
            (value) => (
              <MenuItem key={value} value={value}>
                {t("filters.priorityOption", { value: t(`priority.${value}`) })}
              </MenuItem>
            ),
          )}
        </Select>
      </FormControl>
      <FormControl size="small">
        <Select
          value={filters.location}
          onChange={(event) =>
            update("location", event.target.value as IssueLocation | "all")
          }
          sx={{ minWidth: 120 }}
        >
          <MenuItem value="all">{t("filters.everywhere")}</MenuItem>
          <MenuItem value="backlog">{t("filters.backlog")}</MenuItem>
          <MenuItem value="sprint">{t("filters.sprints")}</MenuItem>
        </Select>
      </FormControl>
      <FormControl size="small">
        <Select
          value={filters.assigneeId}
          onChange={(event) => update("assigneeId", event.target.value)}
          sx={{ minWidth: 135 }}
        >
          <MenuItem value="all">{t("filters.allAssignees")}</MenuItem>
          <MenuItem value="unassigned">{t("filters.unassigned")}</MenuItem>
          {members.map((member) => (
            <MenuItem key={member.id} value={member.userId}>
              {member.user.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl size="small">
        <Select
          value={filters.sort}
          onChange={(event) => update("sort", event.target.value as IssueSort)}
          startAdornment={<ArrowUpDown size={15} />}
          sx={{ minWidth: 135, gap: 1 }}
        >
          <MenuItem value="updated">{t("filters.updated")}</MenuItem>
          <MenuItem value="dueDate">{t("filters.dueDate")}</MenuItem>
          <MenuItem value="priority">{t("filters.priority")}</MenuItem>
          <MenuItem value="title">{t("filters.title")}</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};
