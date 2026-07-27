import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { LoginRequest } from "@features/auth/types";
import { loginSchema } from "@/features/auth/schema/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Box, Stack, Typography } from "@mui/material";
import { Mail, Lock, UserCheck } from "lucide-react";
import { IconTextField } from "./IconTextField";
import { NAMESPACES } from "@app/i18n";
import type { ApiError } from "@shared/api/types";
import { useAuthFormError } from "@features/auth/hooks/useAuthFormError";
import { FormAlert } from "./FormAlert";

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
      sx={{ display: "flex", flexDirection: "column" }}
    >
      <Box sx={{ mb: 3 }}>
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 900, letterSpacing: ".14em" }}>WELCOME BACK</Typography>
        <Typography variant="h5" fontWeight={900} sx={{ mt: .5 }}>
          {t("form.signInTitle")}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: .75, fontSize: 13 }}>Access your workspace and continue where your team left off.</Typography>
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
        sx={{
          minHeight: 50,
          mt: 3.5,
          fontWeight: 900,
          fontSize: "12px",
          borderRadius: 2.75,
          background: "linear-gradient(100deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
          boxShadow: "0 14px 28px -12px rgba(79,70,229,.65)",
          "&:hover": { boxShadow: "0 18px 34px -12px rgba(79,70,229,.75)", transform: "translateY(-1px)" },
        }}
        startIcon={<UserCheck size={14} />}
        disabled={loading}
        loading={loading}
      >
        {t("form.signIn")}
      </Button>
    </Box>
  );
};
