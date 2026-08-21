import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { BrandMark } from "@shared/components";
import { ROUTES } from "@shared/constants";

import { componentStyles } from "./NotFoundPage.styles";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Box component="main" sx={componentStyles.root}>
      <Box aria-hidden sx={componentStyles.ambientGlow} />

      <Card variant="outlined" sx={componentStyles.card}>
        <BrandMark size={52} sx={componentStyles.brand} />
        <Typography aria-hidden sx={componentStyles.code}>
          404
        </Typography>
        <Typography component="h1" sx={componentStyles.title}>
          {t("notFound.title")}
        </Typography>
        <Typography color="text.secondary" sx={componentStyles.description}>
          {t("notFound.description")}
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="center"
          spacing={1.5}
          sx={componentStyles.actions}
        >
          <Button
            variant="contained"
            startIcon={<FolderKanban size={18} aria-hidden />}
            onClick={() => navigate(ROUTES.PROJECT_LIST, { replace: true })}
            sx={componentStyles.primaryAction}
          >
            {t("notFound.backToProjects")}
          </Button>
          <Button
            variant="outlined"
            startIcon={<ArrowLeft size={18} aria-hidden />}
            onClick={() => navigate(-1)}
          >
            {t("notFound.previousPage")}
          </Button>
        </Stack>
      </Card>
    </Box>
  );
};
