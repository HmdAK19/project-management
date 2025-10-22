import React, { useState } from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { useLogin, useRegister } from "@features/auth/hooks/useAuth";
import type { LoginData, RegisterData } from "@features/auth/types";
import LoginForm from "@features/auth/components/LoginForm";
import RegisterForm from "@features/auth/components/RegisterForm";
import loginPic from "@features/auth/assets/login.svg";
import registerPic from "@features/auth/assets/signup.svg";

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  const { mutate: login, isPending: isLoginPending } = useLogin();
  const { mutate: register, isPending: isRegisterPending } = useRegister();

  const handleToggle = () => setIsLogin((prev) => !prev);

  const handleSubmitLogin = (data: LoginData) => {
    login(data);
  };

  const handleSubmitRegister = (data: RegisterData) => {
    register(data);
  };

  return (
    <Box
      sx={{
        height: "var(--full-height)",
        overflow: "hidden",
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
        transition: "background 1s ease",
        // background: isLogin
        //   ? "linear-gradient(135deg, #6a11cb 50%, #2575fc 100%)"
        //   : "linear-gradient(135deg, #11998e 40%, #38ef7d 100%)",
        px: 2,
      }}
    >
      <Container
        sx={{
          display: "flex",
          justifyContent: "center",
          flex: "1",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isLogin ? "login" : "register"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Box textAlign="center">
              <Typography variant="h4" fontWeight="bold" mb={1}>
                {isLogin ? "به سیستم خوش آمدید 👋" : "ساخت حساب جدید ✨"}
              </Typography>
              <Typography mb={3}>
                {isLogin
                  ? "برای ادامه وارد حساب خود شوید"
                  : "فرم زیر را برای ثبت‌نام تکمیل کنید"}
              </Typography>
            </Box>

            <Box
              sx={{
                width: { xs: "100%", md: "30rem" },
                bgcolor: "background.paper",
                py: 4,
                px: { xs: 2, md: 6 },
                borderRadius: 4,
                boxShadow: 6,
              }}
            >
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
            </Box>

            <Button
              variant="text"
              onClick={handleToggle}
              sx={{
                mt: 2,
                textDecoration: "underline",
                "&:hover": { opacity: 0.8 },
              }}
            >
              {isLogin
                ? "حساب ندارید؟ ثبت‌نام کنید"
                : "قبلاً ثبت‌نام کرده‌اید؟ ورود"}
            </Button>
          </motion.div>
        </AnimatePresence>
      </Container>

      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            style={{ width: "100%" }}
            key={isLogin ? "login" : "register"}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
          >
            {isLogin ? (
              <img src={loginPic} alt="Login" />
            ) : (
              <img src={registerPic} alt="Register" />
            )}
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
};

export default AuthPage;
