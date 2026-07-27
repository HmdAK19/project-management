import React, { useState } from "react";
import { Box, Card } from "@mui/material";

import { AnimatePresence, motion } from "framer-motion";
import type { LoginRequest, RegisterRequest } from "@features/auth/types";
import {
  LoginForm,
  RegisterForm,
  AmbientBackground,
  ShowcasePanel,
  AuthHeader,
  LoginNotice,
} from "@features/auth/components";
import { useAuth } from "@features/auth/hooks";
import { useNavigate } from "react-router-dom";
import { useToast } from "@shared/hooks/useToast";
import { isApiError } from "@shared/api/utils";
import type { ApiError } from "@shared/api/types";
import { ROUTES } from "@shared/constants/routes";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

const MotionBox = motion(Box);

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [authError, setAuthError] = useState<ApiError | null>(null);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { t } = useTranslation(NAMESPACES.auth);
  const { login, register, isLoading } = useAuth();

  const captureAuthError = (error: unknown) => {
    setAuthError(isApiError(error) ? error : null);
  };
  const handleSubmitLogin = async (data: LoginRequest) => {
    setAuthError(null);
    try {
      await login(data);
      navigate(ROUTES.PROJECTS, { replace: true });
    } catch (error) {
      captureAuthError(error);
    }
  };
  const handleSubmitRegister = async (data: RegisterRequest) => {
    setAuthError(null);
    try {
      await register(data);
      showToast(t("feedback.accountCreated"), "success");
      navigate(ROUTES.PROJECTS, { replace: true });
    } catch (error) {
      captureAuthError(error);
    }
  };

  const handleToggle = () => {
    setAuthError(null);
    setIsLogin((prev) => !prev);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 1.25, sm: 2.5, md: 4 },
        position: "relative",
        overflow: "hidden",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "radial-gradient(circle at 15% 15%, rgba(59,130,246,.13), transparent 34%), radial-gradient(circle at 85% 85%, rgba(139,92,246,.12), transparent 35%), #080A0E"
            : "radial-gradient(circle at 15% 15%, rgba(59,130,246,.10), transparent 34%), radial-gradient(circle at 85% 85%, rgba(139,92,246,.10), transparent 35%), #F7F9FC",
        color: "text.primary",
        transition: "all 1s",
      }}
    >
      <AmbientBackground />

      <Card
        sx={{
          width: "100%",
          maxWidth: 1100,
          p: 0,
          borderRadius: { xs: 3, sm: 5 },
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 32px 80px -24px rgba(0,0,0,.72)"
              : "0 32px 80px -28px rgba(30,64,175,.28)",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(12, minmax(0, 1fr))" },
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          backdropFilter: "blur(22px)",
          position: "relative",
          zIndex: 10,
          minHeight: { xs: "calc(100dvh - 20px)", sm: 640 },
        }}
      >
        <ShowcasePanel />

        <Box
          sx={{
            gridColumn: { lg: "span 7" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            p: { xs: 2.5, sm: 4, md: 5.5 },
          }}
        >
          <AuthHeader />

          <Box
            sx={{
              my: "auto",
              py: { xs: 3, sm: 4.5 },
              maxWidth: 510,
              width: "100%",
              mx: "auto",
            }}
          >
            <AnimatePresence mode="wait">
              <MotionBox
                key={isLogin ? "login" : "register"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {isLogin ? (
                  <LoginForm
                    onSubmit={handleSubmitLogin}
                    loading={isLoading}
                    error={authError}
                  />
                ) : (
                  <RegisterForm
                    onSubmit={handleSubmitRegister}
                    loading={isLoading}
                    error={authError}
                  />
                )}
              </MotionBox>
            </AnimatePresence>
          </Box>

          <LoginNotice onButtonClick={handleToggle} isLogin={isLogin} />
        </Box>
      </Card>
    </Box>
  );
};

export default AuthPage;
