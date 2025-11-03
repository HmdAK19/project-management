import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  useTheme,
} from "@mui/material";

import { AnimatePresence, motion } from "framer-motion";
import { useLogin } from "@features/auth/hooks/useLogin";
import { useRegister } from "@features/auth/hooks/useRegister";
import type { LoginRequest, RegisterRequest } from "@features/auth/types";
import LoginForm from "@features/auth/components/LoginForm";
import RegisterForm from "@features/auth/components/RegisterForm";
import loginPic from "@features/auth/assets/login.svg";
import registerPic from "@features/auth/assets/signup.svg";

const MotionBox = motion(Box);

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const theme = useTheme();

  const { mutate: login, isPending: isLoginPending } = useLogin();
  const { mutate: register, isPending: isRegisterPending } = useRegister();

  const handleToggle = () => setIsLogin((prev) => !prev);

  const handleSubmitLogin = (data: LoginRequest) => login(data);
  const handleSubmitRegister = (data: RegisterRequest) => register(data);

  const gradientLogin = "linear-gradient(135deg, #6a11cb 40%, #2575fc 100%)";
  const gradientRegister = "linear-gradient(135deg, #11998e 40%, #38ef7d 100%)";

  return (
    <Box
      sx={{
        minHeight: "var(--full-height)",
        overflow: "hidden",
        display: "flex",
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "center",
        background: isLogin ? gradientLogin : gradientRegister,
        transition: "background 0.6s ease-in-out",
        py: { xs: 4, sm: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container alignItems="center" justifyContent="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <AnimatePresence mode="wait">
              <MotionBox
                key={isLogin ? "login" : "register"}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.5 }}
                sx={{
                  bgcolor: "background.paper",
                  borderRadius: 4,
                  boxShadow: 4,
                  p: { xs: 3, sm: 5 },
                }}
              >
                <Box textAlign="center" mb={3}>
                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    color="text.primary"
                    mb={1}
                  >
                    {isLogin ? "به سیستم خوش آمدید 👋" : "ساخت حساب جدید ✨"}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {isLogin
                      ? "برای ادامه وارد حساب خود شوید"
                      : "فرم زیر را برای ثبت‌نام تکمیل کنید"}
                  </Typography>
                </Box>

                {isLogin ? (
                  <LoginForm
                    onSubmit={handleSubmitLogin}
                    loading={isLoginPending}
                  />
                ) : (
                  <RegisterForm
                    onSubmit={handleSubmitRegister}
                    loading={isRegisterPending}
                  />
                )}

                <Button
                  variant="text"
                  onClick={handleToggle}
                  sx={{
                    mt: 2,
                    textDecoration: "underline",
                    color: theme.palette.primary.main,
                    "&:hover": { opacity: 0.8 },
                  }}
                  fullWidth
                >
                  {isLogin
                    ? "حساب ندارید؟ ثبت‌نام کنید"
                    : "قبلاً ثبت‌نام کرده‌اید؟ ورود"}
                </Button>
              </MotionBox>
            </AnimatePresence>
          </Grid>

          <Grid
            size={{ xs: 0, md: 6 }}
            sx={{
              flex: 1,
              display: { xs: "none", sm: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "center",
              minWidth: 400,
            }}
          >
            <AnimatePresence mode="wait">
              <MotionBox
                key={isLogin ? "login-img" : "register-img"}
                initial={{ opacity: 0, scale: 0.9, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.6 }}
                sx={{
                  width: "90%",
                }}
              >
                <Box
                  component="img"
                  src={isLogin ? loginPic : registerPic}
                  alt={isLogin ? "Login" : "Register"}
                  style={{
                    width: "100%",
                    objectFit: "contain",
                    transition: "all 0.5s ease",
                  }}
                />
              </MotionBox>
            </AnimatePresence>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AuthPage;
