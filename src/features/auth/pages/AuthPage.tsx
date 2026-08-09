import React, { useState } from "react";

import { Box, Card } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import type { ApiError } from "@shared/api/types";
import { isApiError } from "@shared/api/utils";
import { ROUTES } from "@shared/constants/routes";
import { useToast } from "@shared/hooks/useToast";

import {
  LoginForm,
  RegisterForm,
  AmbientBackground,
  ShowcasePanel,
  AuthHeader,
  LoginNotice,
} from "../components";
import { useAuth } from "../hooks";
import type { LoginRequest, RegisterRequest } from "../types";
import { componentStyles } from "./AuthPage.styles";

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
    <Box sx={componentStyles.root}>
      <AmbientBackground />

      <Card sx={componentStyles.responsiveDataGrid}>
        <ShowcasePanel />

        <Box sx={componentStyles.verticalLayout}>
          <AuthHeader />

          <Box sx={componentStyles.constrainedContent}>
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
