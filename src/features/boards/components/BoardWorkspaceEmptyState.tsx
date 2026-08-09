import { Box, Button, Typography } from "@mui/material";
import { Kanban, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./BoardWorkspaceEmptyState.styles";

interface BoardWorkspaceEmptyStateProps {
  canManage: boolean;
  onCreate: () => void;
}

export const BoardWorkspaceEmptyState = ({
  canManage,
  onCreate,
}: BoardWorkspaceEmptyStateProps) => {
  const { t } = useTranslation(NAMESPACES.board);

  return (
    <Box sx={componentStyles.root}>
      <Kanban size={56} />
      <Typography variant="h5" fontWeight={700}>
        {t("workspace.empty")}
      </Typography>
      <Typography color="text.secondary">
        {canManage ? t("workspace.emptyManage") : t("workspace.emptyReadOnly")}
      </Typography>
      {canManage && (
        <Button
          variant="contained"
          startIcon={<Plus size={18} />}
          onClick={onCreate}
        >
          {t("workspace.create")}
        </Button>
      )}
    </Box>
  );
};
