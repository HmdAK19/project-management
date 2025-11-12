import { ConfirmDialog } from "@shared/components/ConfirmDialog";

type Props = {
  open: boolean;
  projectName: string | undefined;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const DeleteProjectDialog = ({
  open,
  projectName,
  loading,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title="حذف پروژه"
      message={`آیا از حذف پروژه ${projectName ?? "مورد نظر"} مطمئن هستید؟`}
      confirmText="حذف"
      confirmColor="error"
      onConfirm={onConfirm}
      loading={loading}
    />
  );
};
