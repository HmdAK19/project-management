import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Box, Stack, Typography } from "@mui/material";
import { Mail, Lock, UserCheck } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { ApiError } from "@shared/api/types";

import { useAuthFormError } from "../hooks";
import { loginSchema } from "../schema";
import type { LoginRequest } from "../types";
import { FormAlert } from "./FormAlert";
import { IconTextField } from "./IconTextField";
import { componentStyles } from "./LoginForm.styles";

const LOGIN_FIELDS = ["email", "password"] as const;

type LoginFormProps = {
  onSubmit: SubmitHandler<LoginRequest>;
  loading?: boolean;
  error?: ApiError | null;
};

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  loading,
  error,
}) => {
  const { t } = useTranslation(NAMESPACES.auth);
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: yupResolver(loginSchema),
  });
  const formError = useAuthFormError<LoginRequest>({
    error,
    fields: LOGIN_FIELDS,
    setError,
    clearErrors,
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={componentStyles.root}
    >
      <Box sx={componentStyles.welcomeBackContainer}>
        <Typography
          variant="overline"
          color="primary.main"
          sx={componentStyles.welcomeBack}
        >
          {t("content.welcomeBack")}
        </Typography>
        <Typography
          variant="h5"
          fontWeight={900}
          sx={componentStyles.primaryWelcomeBack}
        >
          {t("form.signInTitle")}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={componentStyles.signInTitle}
        >
          {t("content.loginDescription")}
        </Typography>
      </Box>
      <Stack spacing={2.25}>
        {formError && <FormAlert message={formError} variant="error" />}
        <IconTextField
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
          placeholder={t("form.email")}
          label={t("form.email")}
          icon={<Mail />}
        />
        <IconTextField
          {...register("password")}
          type="password"
          error={!!errors.password}
          helperText={errors.password?.message}
          placeholder={t("form.password")}
          label={t("form.password")}
          icon={<Lock />}
        />
      </Stack>

      <Button
        type="submit"
        variant="contained"
        sx={componentStyles.passwordButton}
        startIcon={<UserCheck size={14} />}
        disabled={loading}
        loading={loading}
      >
        {t("form.signIn")}
      </Button>
    </Box>
  );
};
