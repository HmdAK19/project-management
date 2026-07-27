import {
  Card,
  CardContent,
  Chip,
  InputAdornment,
  MenuItem,
  TextField,
} from "@mui/material";
import { ArrowUpDown, FolderKanban, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { ProjectSort } from "@features/projects/types";

type ProjectListToolbarProps = {
  projectCount: number;
  query: string;
  onQueryChange: (query: string) => void;
  category: string;
  categories: string[];
  sort: ProjectSort;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProjectSort) => void;
};

export const ProjectListToolbar = ({
  projectCount,
  query,
  onQueryChange,
  category,
  categories,
  sort,
  onCategoryChange,
  onSortChange,
}: ProjectListToolbarProps) => {
  const { t } = useTranslation(NAMESPACES.project);

  return (
    <Card
      elevation={0}
      sx={{
        mb: 3,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
        overflow: "visible",
      }}
    >
      <CardContent
        sx={{
          py: 1.5,
          "&:last-child": { pb: 1.5 },
          display: "flex",
          gap: 2,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <TextField
          size="small"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t("list.searchPlaceholder")}
          sx={{ minWidth: { xs: "100%", sm: 310 }, flex: 1, maxWidth: 500 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select
          size="small"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          sx={{ minWidth: 145 }}
        >
          <MenuItem value="all">{t("list.allCategories")}</MenuItem>
          {categories?.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          value={sort}
          onChange={(event) =>
            onSortChange(event.target.value as ProjectSort)
          }
          sx={{ minWidth: 145 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <ArrowUpDown size={15} />
                </InputAdornment>
              ),
            },
          }}
        >
          <MenuItem value="updated">{t("list.sort.updated")}</MenuItem>
          <MenuItem value="name">{t("list.sort.name")}</MenuItem>
          <MenuItem value="workload">{t("list.sort.workload")}</MenuItem>
          <MenuItem value="team">{t("list.sort.team")}</MenuItem>
        </TextField>
        <Chip
          icon={<FolderKanban size={15} />}
          label={t("list.projectCount", { count: projectCount })}
          variant="outlined"
          sx={{ fontWeight: 700 }}
        />
      </CardContent>
    </Card>
  );
};
