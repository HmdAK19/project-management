import { ConfirmDialog } from "@shared/components";

type Props = {
  open: boolean;
  boardName: string | undefined;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const DeleteBoardDialog = ({
  open,
  boardName,
  loading,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title="حذف برد"
      message={`آیا از حذف برد ${boardName ?? "مورد نظر"} مطمئن هستید؟`}
      confirmText="حذف"
      confirmColor="error"
      onConfirm={onConfirm}
      loading={loading}
    />
  );
};
