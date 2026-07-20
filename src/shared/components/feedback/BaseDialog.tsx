"use client";
import { Dialog, DialogTitle, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { ReactNode } from "react";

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
}: Props) => (
  <Dialog
    open={open}
    onClose={onClose}
    fullWidth
    maxWidth={maxWidth}
    sx={{ "& .MuiDialog-paper": { m: { xs: 1, sm: 4 }, maxHeight: { xs: "calc(100dvh - 16px)", sm: "calc(100% - 64px)" } } }}
  >
    <DialogTitle
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 1,
        px: { xs: 2, sm: 3 },
      }}
    >
      {title}
      <IconButton onClick={onClose} aria-label="Close dialog">
        <CloseIcon />
      </IconButton>
    </DialogTitle>
    <DialogContent dividers sx={{ px: { xs: 2, sm: 3 } }}>{children}</DialogContent>
  </Dialog>
);
