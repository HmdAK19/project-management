import { useForm, type SubmitHandler } from "react-hook-form";
import type { RegisterRequest } from "@features/auth/types";
import { registerSchema } from "@features/auth/validation/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { TextField, Button, Box, Stack, Typography } from "@mui/material";

type RegisterFormProps = {
  onSubmit: SubmitHandler<RegisterRequest>;
  loading?: boolean;
};

const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterRequest>({
    resolver: yupResolver(registerSchema),
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h5" mb={3} fontWeight="bold" textAlign="center">
        ثبت‌نام
      </Typography>
      <Stack spacing={2}>
        <TextField
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
          placeholder="نام"
          title="نام"
        />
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
        <TextField
          {...register("confirmPassword")}
          type="password"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
          placeholder="تکرار رمزعبور"
          title="تکرار رمزعبور"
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
        {loading ? "در حال ارسال..." : "ثبت‌نام"}
      </Button>
    </Box>
  );
};

export default RegisterForm;
