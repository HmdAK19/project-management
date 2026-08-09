import {
  alpha,
  Box,
  Button,
  Card,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowLeft, LockKeyhole, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@shared/constants";

import { componentStyles } from "./AccessDeniedPage.styles";

export const AccessDeniedPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Box component="main" sx={componentStyles.root}>
      <Card
        variant="outlined"
        sx={{
          width: "100%",
          maxWidth: 560,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          textAlign: "center",
          background: (theme) =>
            `linear-gradient(150deg, ${alpha(theme.palette.warning.main, 0.08)}, ${theme.palette.background.paper} 45%)`,
        }}
      >
        <Box
          sx={{
            width: 72,
            height: 72,
            mx: "auto",
            mb: 2.5,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            color: "warning.main",
            bgcolor: (theme) => alpha(theme.palette.warning.main, 0.12),
          }}
        >
          <ShieldAlert size={34} aria-hidden />
        </Box>
        <Chip
          size="small"
          icon={<LockKeyhole size={13} />}
          label={t("accessDenied.code")}
          color="warning"
          variant="outlined"
        />
        <Typography
          component="h1"
          variant="h4"
          fontWeight={900}
          sx={componentStyles.sectionTitle}
        >
          {t("accessDenied.title")}
        </Typography>
        <Typography color="text.secondary" sx={componentStyles.description}>
          {t("accessDenied.description")}
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="center"
          spacing={1}
          sx={componentStyles.accessDeniedSection}
        >
          <Button
            variant="contained"
            startIcon={<ArrowLeft size={17} />}
            onClick={() => navigate(ROUTES.PROJECT_LIST, { replace: true })}
          >
            {t("accessDenied.backToProjects")}
          </Button>
          <Button variant="text" onClick={() => navigate(-1)}>
            {t("accessDenied.previousPage")}
          </Button>
        </Stack>
      </Card>
    </Box>
  );
};
