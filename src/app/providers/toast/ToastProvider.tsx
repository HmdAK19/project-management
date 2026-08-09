import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Alert, Box, Button, Paper, useMediaQuery, useTheme } from "@mui/material";
import { AnimatePresence, motion, type Transition } from "framer-motion";

import {
  ToastContext,
  type Toast,
  type ToastOptions,
  type ToastType,
} from "./ToastContext";
import {
  componentStyles,
  getToastPaperSx,
  nativeStyles,
} from "./ToastProvider.styles";

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastsRef = useRef<Toast[]>([]);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const nextId = useRef(0);
  const theme = useTheme();
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const clearTimer = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
  }, []);

  const dismiss = useCallback(
    (id: string) => {
      clearTimer(id);
      const toast = toastsRef.current.find((item) => item.id === id);
      if (!toast) return;

      const nextToasts = toastsRef.current.filter((item) => item.id !== id);
      toastsRef.current = nextToasts;
      setToasts(nextToasts);
      toast.onDismiss?.();
    },
    [clearTimer],
  );

  const scheduleDismiss = useCallback(
    (toast: Toast, duration = toast.duration) => {
      clearTimer(toast.id);
      if (duration === null) return;

      timers.current.set(
        toast.id,
        setTimeout(() => dismiss(toast.id), duration),
      );
    },
    [clearTimer, dismiss],
  );

  const notify = useCallback(
    (options: ToastOptions): string => {
      const id = options.id ?? `toast-${++nextId.current}`;
      const toast: Toast = {
        id,
        message: options.message,
        type: options.type ?? "info",
        duration: options.duration === undefined ? 4000 : options.duration,
        dismissible: options.dismissible ?? true,
        action: options.action,
        onDismiss: options.onDismiss,
      };

      const existingIndex = toastsRef.current.findIndex(
        (item) => item.id === id,
      );
      const nextToasts = [...toastsRef.current];
      if (existingIndex >= 0) nextToasts[existingIndex] = toast;
      else nextToasts.push(toast);

      toastsRef.current = nextToasts;
      setToasts(nextToasts);
      scheduleDismiss(toast);
      return id;
    },
    [scheduleDismiss],
  );

  const showToast = useCallback(
    (message: string, type: ToastType = "info") => {
      notify({ message, type });
    },
    [notify],
  );

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      timers.current.clear();
    },
    [],
  );

  const contextValue = useMemo(
    () => ({ notify, dismiss, showToast }),
    [dismiss, notify, showToast],
  );

  const transition: Transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: "easeOut" };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      <Box sx={componentStyles.root}>
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.9 }}
              transition={transition}
              style={nativeStyles.toastItem}
              onMouseEnter={() => clearTimer(toast.id)}
              onMouseLeave={() =>
                scheduleDismiss(toast, toast.duration === null ? null : 2000)
              }
              onFocus={() => clearTimer(toast.id)}
              onBlur={() =>
                scheduleDismiss(toast, toast.duration === null ? null : 2000)
              }
            >
              <Paper elevation={6} sx={getToastPaperSx(theme, toast.type)}>
                <Alert
                  severity={toast.type}
                  role={toast.type === "error" ? "alert" : "status"}
                  onClose={
                    toast.dismissible ? () => dismiss(toast.id) : undefined
                  }
                  action={
                    toast.action ? (
                      <Button
                        color="inherit"
                        size="small"
                        onClick={() => {
                          toast.action?.onClick();
                          if (toast.action?.dismissOnClick !== false) {
                            dismiss(toast.id);
                          }
                        }}
                      >
                        {toast.action.label}
                      </Button>
                    ) : undefined
                  }
                  variant="filled"
                  sx={componentStyles.alert}
                >
                  {toast.message}
                </Alert>
              </Paper>
            </motion.div>
          ))}
        </AnimatePresence>
      </Box>
    </ToastContext.Provider>
  );
};
