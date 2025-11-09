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
}: Props) => (
  <BaseDialog
    open={open}
    onClose={onClose}
    title={mode === "create" ? "افزودن پروژه" : "ویرایش پروژه"}
  >
    <ProjectForm
      mode={mode}
      defaultValues={initialData}
      onSubmit={async (data) => {
        await onSubmit(data);
        onClose();
      }}
      loading={loading}
    />
  </BaseDialog>
);
