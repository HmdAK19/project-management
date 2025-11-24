import { BaseDialog } from "@/shared/components";
import type { FormMode } from "@/shared/types";
import { ProjectForm } from "@features/projects/components";
import type { ProjectFormValues } from "@features/projects/types";

type Props = {
  open: boolean;
  onClose: () => void;
  initialData?: ProjectFormValues;
  onSubmit: (data: ProjectFormValues) => Promise<void> | void;
  mode?: FormMode;
  loading: boolean;
};

export const ProjectFormDialog = ({
  open,
  onClose,
  initialData,
  onSubmit,
  mode = "create",
  loading,
}: Props) => {
  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={mode === "create" ? "افزودن پروژه" : "ویرایش پروژه"}
    >
      <ProjectForm
        mode={mode}
        defaultValues={initialData}
        onSubmit={onSubmit}
        loading={loading}
      />
    </BaseDialog>
  );
};
