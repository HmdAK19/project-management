import type { ReactNode } from "react";
import { Alert, AlertTitle, Box } from "@mui/material";
import { isApiError } from "@/shared/api/utils";

export interface ErrorViewProps {
  error?: unknown;
  title?: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  size?: "sm" | "md" | "lg";
}

export const ErrorView = ({
  error,
  title = "خطایی رخ داده است",
  description,
  action,
}: ErrorViewProps) => {
  const message =
    error instanceof Error || isApiError(error)
      ? error.message
      : "خطا در دریافت اطلاعات";

  return (
    <Box mt={3}>
      <Alert severity="error">
        <AlertTitle>{title}</AlertTitle>
        {description || message}
        {action && <Box mt={2}>{action}</Box>}
      </Alert>
    </Box>
  );
};
