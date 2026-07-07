import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { RegisterRequest } from "@features/auth/types";
import { registerSchema } from "@/features/auth/schema/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Box, Stack, Typography } from "@mui/material";
import { IconTextField } from "./IconTextField";
import { Lock, Mail, UserIcon } from "lucide-react";
import { NAMESPACES } from "@app/i18n";

type RegisterFormProps = {
  onSubmit: SubmitHandler<RegisterRequest>;
  loading?: boolean;
};

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  loading,
}) => {
  const { t } = useTranslation(NAMESPACES.auth);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterRequest>({
    resolver: yupResolver(registerSchema),
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "action.hover",
          border: 1,
          borderColor: "divider",
          borderRadius: 10,
          mb: 1,
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center">
          {t("form.signUpTitle")}
        </Typography>
      </Box>
      <Stack spacing={2}>
        <IconTextField
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
          placeholder={t("form.name")}
          label={t("form.name")}
          variant="standard"
          icon={<UserIcon />}
        />
        <IconTextField
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
          placeholder={t("form.email")}
          label={t("form.email")}
          variant="standard"
          icon={<Mail />}
        />
        <IconTextField
          {...register("password")}
          type="password"
          error={!!errors.password}
          helperText={errors.password?.message}
          placeholder={t("form.password")}
          label={t("form.password")}
          variant="standard"
          icon={<Lock />}
        />
        <IconTextField
          {...register("confirmPassword")}
          type="password"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
          placeholder={t("form.confirmPassword")}
          label={t("form.confirmPassword")}
          variant="standard"
          icon={<Lock />}
        />
      </Stack>
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          mt: 3,
          py: 1.3,
          fontSize: "1rem",
          borderRadius: 3,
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
