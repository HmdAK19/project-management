import { BaseDialog } from "@/shared/components/BaseDialog";
import { ProjectForm } from "@features/projects/components/ProjectForm";
import type { FormMode, ProjectFormValues } from "@features/projects/types";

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
  const handleSubmit = async (data: ProjectFormValues) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={mode === "create" ? "افزودن پروژه" : "ویرایش پروژه"}
    >
      <ProjectForm
        mode={mode}
        defaultValues={initialData}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </BaseDialog>
  );
};
