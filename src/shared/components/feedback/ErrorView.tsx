import type { ReactNode } from "react";

import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import { isApiError } from "@/shared/api/utils";
import { Box, Paper, Stack, Typography } from "@mui/material";

import { errorViewStyles as styles } from "./ErrorView.styles";

export type ErrorViewSize = "sm" | "md" | "lg";
export type ErrorViewLayout = "inline" | "page";

export interface ErrorViewProps {
  error?: unknown;
  title?: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  size?: ErrorViewSize;
  layout?: ErrorViewLayout;
}

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error || isApiError(error)) return error.message;
  return "خطا در دریافت اطلاعات";
};

export const ErrorView = ({
  error,
  title = "خطایی رخ داده است",
  description,
  action,
  icon = <ErrorOutlineRoundedIcon aria-hidden />,
  size = "md",
  layout = "inline",
}: ErrorViewProps) => {
  const message = description ?? getErrorMessage(error);
  const isPageLayout = layout === "page";

  return (
    <Box component={isPageLayout ? "main" : "div"} sx={styles.root(layout)}>
      <Paper
        role="alert"
        aria-live="assertive"
        elevation={0}
        sx={styles.card(size, layout)}
      >
        <Box aria-hidden sx={styles.accent} />
        <Stack alignItems="center" sx={styles.content(size)}>
          <Box sx={styles.icon(size)}>{icon}</Box>
          <Stack spacing={1} alignItems="center" sx={styles.copy}>
            <Typography
              component="h1"
              variant={size === "sm" ? "h6" : "h5"}
              sx={styles.title}
            >
              {title}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={styles.description}
            >
              {message}
            </Typography>
          </Stack>
          {action && <Box sx={styles.action}>{action}</Box>}
        </Stack>
      </Paper>
    </Box>
  );
};
