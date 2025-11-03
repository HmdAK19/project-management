import { useForm, type SubmitHandler } from "react-hook-form";
import type { LoginRequest } from "@features/auth/types";
import { loginSchema } from "@features/auth/validation/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { TextField, Button, Box, Typography, Stack } from "@mui/material";

type LoginFormProps = {
  onSubmit: SubmitHandler<LoginRequest>;
  loading?: boolean;
};

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: yupResolver(loginSchema),
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h5" mb={3} fontWeight="bold" textAlign="center">
        ورود به حساب
      </Typography>
      <Stack spacing={2}>
        <TextField
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
          placeholder="ایمیل"
          title="ایمیل"
        />
        <TextField
          {...register("password")}
          type="password"
          error={!!errors.password}
          helperText={errors.password?.message}
          placeholder="رمزعبور"
          title="رمزعبور"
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
      >
        {loading ? "در حال ارسال..." : "ورود"}
      </Button>
    </Box>
  );
};

export default LoginForm;
