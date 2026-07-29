import { useTranslation } from "react-i18next";

import { Box, InputAdornment, MenuItem, TextField } from "@mui/material";
import { Search } from "lucide-react";

import { NAMESPACES } from "@app/i18n";
import type { ActivityCategory, ActivityFilters } from "@features/activity";
import type { ProjectMember } from "@features/members";
import { componentStyles } from "./ActivityToolbar.styles";

interface Props {
  filters: ActivityFilters;
  members: ProjectMember[];
  onChange: (value: ActivityFilters) => void;
}

export const ActivityToolbar = ({ filters, members, onChange }: Props) => {
  const { t } = useTranslation(NAMESPACES.activity);
  return (
    <Box sx={componentStyles.root}>
      <TextField
        size="small"
        value={filters.query}
        onChange={(event) =>
          onChange({ ...filters, query: event.target.value })
        }
        placeholder={t("toolbar.search")}
        sx={componentStyles.searchField}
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
        value={filters.category}
        onChange={(event) =>
          onChange({
            ...filters,
            category: event.target.value as ActivityCategory,
          })
        }
        sx={componentStyles.allField}
      >
        <MenuItem value="all">{t("toolbar.all")}</MenuItem>
        <MenuItem value="task">{t("toolbar.tasks")}</MenuItem>
        <MenuItem value="sprint">{t("toolbar.sprints")}</MenuItem>
        <MenuItem value="team">{t("toolbar.team")}</MenuItem>
        <MenuItem value="project">{t("toolbar.project")}</MenuItem>
        <MenuItem value="other">{t("toolbar.other")}</MenuItem>
      </TextField>
      <TextField
        select
        size="small"
        value={filters.userId}
        onChange={(event) =>
          onChange({ ...filters, userId: event.target.value })
        }
        sx={componentStyles.otherField}
      >
        <MenuItem value="all">{t("toolbar.everyone")}</MenuItem>
        {members.map((member) => (
          <MenuItem key={member.id} value={member.userId}>
            {member.user.name}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
};
