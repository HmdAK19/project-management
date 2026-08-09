import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Box, Stack, Typography } from "@mui/material";
import { Lock, Mail, UserIcon } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { ApiError } from "@shared/api/types";

import { useAuthFormError } from "../hooks";
import { registerSchema } from "../schema";
import type { RegisterRequest } from "../types";
import { FormAlert } from "./FormAlert";
import { IconTextField } from "./IconTextField";
import { componentStyles } from "./RegisterForm.styles";

const REGISTER_FIELDS = [
  "name",
  "email",
  "password",
  "confirmPassword",
] as const;

type RegisterFormProps = {
  onSubmit: SubmitHandler<RegisterRequest>;
  loading?: boolean;
  error?: ApiError | null;
};

export const RegisterForm: React.FC<RegisterFormProps> = ({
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
  } = useForm<RegisterRequest>({
    resolver: yupResolver(registerSchema),
  });
  const formError = useAuthFormError<RegisterRequest>({
    error,
    fields: REGISTER_FIELDS,
    setError,
    clearErrors,
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Box sx={componentStyles.root}>
        <Typography
          variant="overline"
          color="primary.main"
          sx={componentStyles.createWorkspace}
        >
          {t("content.createWorkspace")}
        </Typography>
        <Typography
          variant="h5"
          fontWeight={900}
          sx={componentStyles.primaryCreateWorkspace}
        >
          {t("form.signUpTitle")}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={componentStyles.signUpTitle}
        >
          {t("content.registerDescription")}
        </Typography>
      </Box>
      <Stack spacing={2.1}>
        {formError && <FormAlert message={formError} variant="error" />}
        <IconTextField
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
          placeholder={t("form.name")}
          label={t("form.name")}
          icon={<UserIcon />}
        />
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
        <IconTextField
          {...register("confirmPassword")}
          type="password"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
          placeholder={t("form.confirmPassword")}
          label={t("form.confirmPassword")}
          icon={<Lock />}
        />
      </Stack>
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={componentStyles.submitButton}
        disabled={loading}
        loading={loading}
      >
        {t("form.signUp")}
      </Button>
    </Box>
  );
};
