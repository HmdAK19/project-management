import { useForm, type SubmitHandler } from "react-hook-form";
import type { LoginRequest } from "@features/auth/types";
import { loginSchema } from "@/features/auth/schema/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Box, Stack, Typography } from "@mui/material";
import { Mail, Lock, UserCheck } from "lucide-react";
import { IconTextField } from "./IconTextField";

type LoginFormProps = {
  onSubmit: SubmitHandler<LoginRequest>;
  loading?: boolean;
};

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: yupResolver(loginSchema),
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column" }}
    >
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
          Sing In
        </Typography>
      </Box>
      <Stack spacing={2}>
        <IconTextField
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
          placeholder="Email"
          label="Email"
          variant="standard"
          icon={<Mail />}
        />
        <IconTextField
          {...register("password")}
          type="password"
          error={!!errors.password}
          helperText={errors.password?.message}
          placeholder="Password"
          label="Password"
          variant="standard"
          icon={<Lock />}
        />
      </Stack>

      <Button
        type="submit"
        variant="contained"
        sx={{
          py: 1.2,
          mt: 3,
          fontWeight: 900,
          fontSize: "12px",
          borderRadius: 3,
        }}
        startIcon={<UserCheck size={14} />}
        disabled={loading}
        loading={loading}
      >
        Sign In
      </Button>
    </Box>
  );
};
