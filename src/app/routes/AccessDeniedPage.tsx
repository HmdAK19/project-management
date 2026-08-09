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
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@shared/constants/routes";
import { useLanguage } from "@shared/hooks/useLanguage";

import { componentStyles } from "./AccessDeniedPage.styles";

export const AccessDeniedPage = () => {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const fa = lang === "fa";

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
          label={fa ? "۴۰۳ · دسترسی غیرمجاز" : "403 · Access denied"}
          color="warning"
          variant="outlined"
        />
        <Typography
          component="h1"
          variant="h4"
          fontWeight={900}
          sx={componentStyles.sectionTitle}
        >
          {fa
            ? "نقش شما اجازه ورود به این بخش را نمی‌دهد"
            : "This area needs a different project role"}
        </Typography>
        <Typography color="text.secondary" sx={componentStyles.description}>
          {fa
            ? "حساب شما وارد شده است، اما نقش فعلی‌تان مجوز لازم را ندارد. برای دریافت دسترسی با مالک یا مدیر پروژه هماهنگ کنید."
            : "Your account is signed in, but your role in this project does not include the required permission. Ask the project owner or an administrator if you need access."}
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
            {fa ? "بازگشت به پروژه‌های من" : "Back to my projects"}
          </Button>
          <Button variant="text" onClick={() => navigate(-1)}>
            {fa ? "صفحه قبلی" : "Go to previous page"}
          </Button>
        </Stack>
      </Card>
    </Box>
  );
};
