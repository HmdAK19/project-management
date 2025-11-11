import { Stack, Typography, Button } from "@mui/material";
import { BaseDialog } from "@shared/components/BaseDialog";

type Props = {
  open: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmColor?: "primary" | "error" | "warning" | "success";
  onConfirm: () => void;
  onClose: () => void;
  loading?: boolean;
};

export const ConfirmDialog = ({
  open,
  title = "تأیید عملیات",
  message,
  confirmText = "تأیید",
  cancelText = "انصراف",
  confirmColor = "primary",
  onConfirm,
  onClose,
  loading = false,
}: Props) => (
  <BaseDialog open={open} onClose={onClose} title={title}>
    <Stack spacing={3}>
      <Typography>{message}</Typography>

      <Stack direction="row" justifyContent="flex-end" spacing={2}>
        <Button onClick={onClose} variant="outlined">
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor}
          variant="contained"
          loading={loading}
        >
          {confirmText}
        </Button>
      </Stack>
    </Stack>
  </BaseDialog>
);
