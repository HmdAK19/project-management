import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { yupResolver } from "@hookform/resolvers/yup";
import { TextField, MenuItem, Stack, Button } from "@mui/material";
import { projectSchema } from "@features/projects/schema";
import {
  PROJECT_STATUS,
  type ProjectFormValues,
} from "@features/projects/types";
import { useEffect } from "react";
import type { FormMode } from "@/shared/types";
import { NAMESPACES } from "@app/i18n";

type Props = {
  defaultValues?: ProjectFormValues;
  onSubmit: (data: ProjectFormValues) => void;
  isSubmitting?: boolean;
  mode?: FormMode;
  loading: boolean;
};

export const ProjectForm = ({
  defaultValues,
  onSubmit,
  isSubmitting,
  mode = "create",
  loading,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.project);
  const { t: tCommon } = useTranslation(NAMESPACES.common);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProjectFormValues>({
    defaultValues: defaultValues ?? {
      name: "",
      description: "",
      status: "ACTIVE",
    },
    resolver: yupResolver(projectSchema),
  });

  useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} sx={{ mt: 1 }}>
        <TextField
          label={t("form.name")}
          placeholder={t("form.namePlaceholder")}
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
          fullWidth
        />

        <TextField
          label={t("form.description")}
          placeholder={t("form.descriptionPlaceholder")}
          multiline
          rows={3}
          {...register("description")}
          error={!!errors.description}
          helperText={errors.description?.message}
          fullWidth
        />

        {mode === "edit" && (
          <TextField
            select
            label={t("form.status")}
            {...register("status")}
            fullWidth
            error={!!errors.status}
            helperText={errors.status?.message}
            defaultValue={defaultValues?.status}
          >
            {Object.entries(PROJECT_STATUS).map(([key, value]) => (
              <MenuItem key={value} value={value}>
                {tCommon(`status.${key}`)}
              </MenuItem>
            ))}
          </TextField>
        )}

        <Stack direction="row" justifyContent="flex-end" spacing={1}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            loading={loading}
          >
            {mode === "create" ? tCommon("actions.create") : tCommon("actions.save")}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
};
