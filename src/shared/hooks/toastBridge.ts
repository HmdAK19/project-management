type ToastFn = (message: string, type?: "success" | "error" | "info") => void;

let showToastFn: ToastFn | null = null;

export const toastBridge = {
  set(showToast: ToastFn) {
    showToastFn = showToast;
  },
  success(message: string) {
    showToastFn?.(message, "success");
  },
  error(message: string) {
    showToastFn?.(message, "error");
  },
  info(message: string) {
    showToastFn?.(message, "info");
  },
};
