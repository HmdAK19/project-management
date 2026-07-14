import { Card, CardContent, Chip, InputAdornment, TextField } from "@mui/material";
import { FolderKanban, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

type ProjectListToolbarProps = {
  projectCount: number;
  query: string;
  onQueryChange: (query: string) => void;
};

export const ProjectListToolbar = ({ projectCount, query, onQueryChange }: ProjectListToolbarProps) => {
  const { t } = useTranslation(NAMESPACES.project);

  return (
    <Card elevation={0} sx={{ mb: 3, border: 1, borderColor: "divider", borderRadius: 3, overflow: "visible" }}>
      <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 }, display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
        <TextField
          size="small"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t("list.searchPlaceholder")}
          sx={{ minWidth: { xs: "100%", sm: 310 }, flex: 1, maxWidth: 500 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><Search size={18} /></InputAdornment> }}
        />
        <Chip icon={<FolderKanban size={15} />} label={t("list.projectCount", { count: projectCount })} variant="outlined" sx={{ fontWeight: 700 }} />
      </CardContent>
    </Card>
  );
};
