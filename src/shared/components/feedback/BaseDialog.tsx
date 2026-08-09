"use client";
import type { ReactNode } from "react";

import CloseIcon from "@mui/icons-material/Close";
import { Dialog, DialogTitle, DialogContent, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";

import { componentStyles } from "./BaseDialog.styles";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg";
};

export const BaseDialog = ({
  open,
  title,
  onClose,
  children,
  maxWidth = "sm",
}: Props) => {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth={maxWidth}
      sx={componentStyles.root}
    >
      <DialogTitle sx={componentStyles.dialogTitle}>
        {title}
        <IconButton onClick={onClose} aria-label={t("dialog.close")}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={componentStyles.dialogContent}>
        {children}
      </DialogContent>
    </Dialog>
  );
};
