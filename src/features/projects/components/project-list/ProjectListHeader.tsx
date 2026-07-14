import { Box, Button, Stack, Typography, useTheme } from "@mui/material";
import { BriefcaseBusiness, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

type ProjectListHeaderProps = {
  onCreate: () => void;
};

export const ProjectListHeader = ({ onCreate }: ProjectListHeaderProps) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.project);

  return (
    <Box sx={{ display: "flex", alignItems: { xs: "stretch", sm: "center" }, flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", gap: 2.5, mb: 4 }}>
      <Box>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.75 }}>
          <BriefcaseBusiness size={19} color={theme.palette.primary.main} />
          <Typography variant="overline" color="primary.main" fontWeight={800}>
            {t("list.workspace")}
          </Typography>
        </Stack>
        <Typography variant="h4" fontWeight={850}>{t("list.title")}</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>{t("list.description")}</Typography>
      </Box>
      <Button variant="contained" startIcon={<Plus size={19} />} onClick={onCreate} sx={{ alignSelf: { xs: "stretch", sm: "center" }, borderRadius: 2.5, px: 2.5, py: 1.25 }}>
        {t("list.create")}
      </Button>
    </Box>
  );
};
