import { BaseDialog } from "@/shared/components";
import type { FormMode } from "@/shared/types";
import { BoardForm } from "./BoardForm";
import type { BoardFormValues } from "@features/boards/types";

type Props = {
  open: boolean;
  onClose: () => void;
  initialData?: BoardFormValues;
  onSubmit: (data: BoardFormValues) => Promise<void> | void;
  mode?: FormMode;
  loading: boolean;
};

export const BoardFormDialog = ({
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
      title={mode === "create" ? "افزودن برد" : "ویرایش برد"}
    >
      <BoardForm
        mode={mode}
        defaultValues={initialData}
        onSubmit={onSubmit}
        loading={loading}
      />
    </BaseDialog>
  );
};
