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
import { useLoginHandler, useRegister } from "@features/auth/hooks";

const MotionBox = motion(Box);

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  const { mutateAsync: registerUser, isPending: isRegisterLoading } =
    useRegister();
  const { loginUser, isLoading: isLoginLoading } = useLoginHandler();

  const handleSubmitLogin = (data: LoginRequest) => loginUser(data);
  const handleSubmitRegister = async (data: RegisterRequest) => {
    try {
      await registerUser(data);
      setIsLogin(true);
    } catch {
      // Error feedback is handled by the mutation.
    }
  };

  const handleToggle = () => setIsLogin((prev) => !prev);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 1, sm: 2, md: 4 },
        position: "relative",
        overflow: "hidden",
        bgcolor: "background.default",
        color: "text.primary",
        transition: "all 1s",
      }}
    >
      <AmbientBackground />

      <Card
        sx={{
          width: "100%",
          maxWidth: 1024,
          borderRadius: { xs: 3, sm: 5 },
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(12, minmax(0, 1fr))" },
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          backdropFilter: "blur(12px)",
          position: "relative",
          zIndex: 10,
          minHeight: { xs: "calc(100dvh - 16px)", sm: 600 },
        }}
      >
        <ShowcasePanel />

        <Box
          sx={{
            gridColumn: { lg: "span 7" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            p: { xs: 2, sm: 3, md: 5 },
          }}
        >
          <AuthHeader />

          <Box sx={{ my: "auto", py: { xs: 2.5, sm: 4 } }}>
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
                    loading={isLoginLoading}
                  />
                ) : (
                  <RegisterForm
                    onSubmit={handleSubmitRegister}
                    loading={isRegisterLoading}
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
