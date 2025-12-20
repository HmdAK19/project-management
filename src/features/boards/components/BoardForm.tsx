import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { TextField, Stack, Button } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import type { FormMode } from "@/shared/types";
import type { BoardFormValues } from "@features/boards/types";
import { boardSchema } from "@features/boards/schema";

type Props = {
  defaultValues?: BoardFormValues;
  onSubmit: (data: BoardFormValues) => void;
  isSubmitting?: boolean;
  mode?: FormMode;
  loading: boolean;
};

export const BoardForm = ({
  defaultValues,
  onSubmit,
  isSubmitting,
  mode = "create",
  loading,
}: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BoardFormValues>({
    defaultValues: defaultValues ?? {
      name: "",
    },
    resolver: yupResolver(boardSchema),
  });

  useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} sx={{ mt: 1 }}>
        <TextField
          label="نام برد"
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
          fullWidth
        />
        <Stack direction="row" justifyContent="flex-end" spacing={1}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            loading={loading}
          >
            {mode === "create" ? "ایجاد" : "ذخیره"}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
};
