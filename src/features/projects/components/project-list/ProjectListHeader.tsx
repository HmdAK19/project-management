import { alpha, Box, Button, Chip, Stack, Typography, useTheme } from "@mui/material";
import { BriefcaseBusiness, Plus, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

type ProjectListHeaderProps = {
  onCreate: () => void;
};

export const ProjectListHeader = ({ onCreate }: ProjectListHeaderProps) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.project);

  return (
    <Box sx={{ position: "relative", display: "flex", alignItems: { xs: "stretch", sm: "center" }, flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", gap: 2.5, mb: 2, p: { xs: 2.5, md: 3.5 }, borderRadius: 4, overflow: "hidden", border: 1, borderColor: alpha(theme.palette.primary.main, .16), background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, .11)}, ${alpha(theme.palette.secondary.main, .04)} 55%, transparent)`, "&::after": { content: '""', position: "absolute", width: 220, height: 220, borderRadius: "50%", bgcolor: alpha(theme.palette.primary.main, .08), insetInlineEnd: -80, top: -120 } }}>
      <Box>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.75 }}>
          <BriefcaseBusiness size={19} color={theme.palette.primary.main} />
          <Typography variant="overline" color="primary.main" fontWeight={800}>
            {t("list.workspace")}
          </Typography>
          <Chip icon={<Sparkles size={12} />} label={t("list.portfolio")} size="small" variant="outlined" sx={{ height: 22, fontSize: 10 }} />
        </Stack>
        <Typography variant="h4" fontWeight={850}>{t("list.title")}</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>{t("list.description")}</Typography>
      </Box>
      <Button variant="contained" startIcon={<Plus size={19} />} onClick={onCreate} sx={{ zIndex: 1, alignSelf: { xs: "stretch", sm: "center" }, borderRadius: 2.5, px: 2.5, py: 1.25, boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, .25)}` }}>
        {t("list.create")}
      </Button>
    </Box>
  );
};
