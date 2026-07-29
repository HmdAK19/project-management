import { useState, useRef, type ReactNode } from "react";

import { Alert, Box, Paper, useTheme } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";

import {
  componentStyles,
  getToastPaperSx,
  nativeStyles,
} from "./ToastProvider.styles";
import { ToastContext, type Toast, type ToastType } from "./ToastContext";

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

      <Box sx={componentStyles.root}>
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.9 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={nativeStyles.toastItem}
              onMouseEnter={() => handleMouseEnter(toast.id)}
              onMouseLeave={() => handleMouseLeave(toast.id)}
            >
              <Paper elevation={6} sx={getToastPaperSx(theme, toast.type)}>
                <Alert
                  severity={toast.type}
                  onClose={() => handleClose(toast.id)}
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
