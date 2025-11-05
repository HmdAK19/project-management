import { useState, useRef, type ReactNode } from "react";
import { Alert, Box, Paper, useTheme } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import {
  ToastContext,
  type Toast,
  type ToastType,
} from "@app/providers/toast/ToastContext";

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const theme = useTheme();

  const showToast = (message: string, type: ToastType = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    const timeoutId = setTimeout(() => handleClose(id), 4000);
    timers.current.set(id, timeoutId);
  };

  const handleClose = (id: number) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const handleMouseEnter = (id: number) => {
    const timeoutId = timers.current.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      timers.current.delete(id);
    }
  };

  const handleMouseLeave = (id: number) => {
    if (!timers.current.has(id)) {
      const timeoutId = setTimeout(() => handleClose(id), 2000);
      timers.current.set(id, timeoutId);
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          left: 10,
          display: "flex",
          flexDirection: "column-reverse",
          alignItems: "center",
          gap: 1.5,
          zIndex: 2000,
          pointerEvents: "none",
        }}
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.9 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ pointerEvents: "auto" }}
              onMouseEnter={() => handleMouseEnter(toast.id)}
              onMouseLeave={() => handleMouseLeave(toast.id)}
            >
              <Paper
                elevation={6}
                sx={{
                  minWidth: 280,
                  maxWidth: 400,
                  bgcolor: theme.palette[toast.type].main,
                  color: theme.palette.getContrastText(
                    theme.palette.text.primary
                  ),
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <Alert
                  severity={toast.type}
                  onClose={() => handleClose(toast.id)}
                  variant="filled"
                  sx={{
                    bgcolor: "transparent",
                    color: "inherit",
                    py: 1,
                  }}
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
