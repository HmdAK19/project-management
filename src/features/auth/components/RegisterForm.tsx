import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { RegisterRequest } from "@features/auth/types";
import { registerSchema } from "@/features/auth/schema/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Box, Stack, Typography } from "@mui/material";
import { IconTextField } from "./IconTextField";
import { Lock, Mail, UserIcon } from "lucide-react";
import { NAMESPACES } from "@app/i18n";
import type { ApiError } from "@shared/api/types";
import { useAuthFormError } from "@features/auth/hooks/useAuthFormError";
import { FormAlert } from "./FormAlert";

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
      <Box sx={{ mb: 3 }}>
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 900, letterSpacing: ".14em" }}>CREATE WORKSPACE</Typography>
        <Typography variant="h5" fontWeight={900} sx={{ mt: .5 }}>
          {t("form.signUpTitle")}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: .75, fontSize: 13 }}>Set up your account and bring planning, delivery and insights together.</Typography>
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
        sx={{
          mt: 3,
          minHeight: 50,
          fontSize: "1rem",
          borderRadius: 2.75,
          fontWeight: 900,
          background: "linear-gradient(100deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
          boxShadow: "0 14px 28px -12px rgba(79,70,229,.65)",
          "&:hover": { boxShadow: "0 18px 34px -12px rgba(79,70,229,.75)", transform: "translateY(-1px)" },
          textTransform: "none",
        }}
        disabled={loading}
        loading={loading}
      >
        {t("form.signUp")}
      </Button>
    </Box>
  );
};
