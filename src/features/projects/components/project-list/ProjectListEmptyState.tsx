import { Button, Card, Typography, useTheme } from "@mui/material";
import { FolderKanban } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

type ProjectListEmptyStateProps = {
  hasQuery: boolean;
  onCreate: () => void;
};

export const ProjectListEmptyState = ({ hasQuery, onCreate }: ProjectListEmptyStateProps) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.project);

  return (
    <Card variant="outlined" sx={{ borderRadius: 4, textAlign: "center", py: 8, borderStyle: "dashed" }}>
      <FolderKanban size={46} color={theme.palette.text.secondary} />
      <Typography variant="h6" fontWeight={800} sx={{ mt: 2 }}>
        {hasQuery ? t("list.noResultsTitle") : t("list.emptyTitle")}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
        {hasQuery ? t("list.noResultsDescription") : t("list.emptyDescription")}
      </Typography>
      {!hasQuery && <Button variant="contained" onClick={onCreate}>{t("list.createFirst")}</Button>}
    </Card>
  );
};
