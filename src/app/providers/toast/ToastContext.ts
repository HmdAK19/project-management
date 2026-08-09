import { createContext } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastAction {
  label: string;
  onClick: () => void;
  dismissOnClick?: boolean;
}

export interface ToastOptions {
  id?: string;
  message: string;
  type?: ToastType;
  duration?: number | null;
  dismissible?: boolean;
  action?: ToastAction;
  onDismiss?: () => void;
}

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration: number | null;
  dismissible: boolean;
  action?: ToastAction;
  onDismiss?: () => void;
}

export interface ToastContextValue {
  notify: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  showToast: (message: string, type?: ToastType) => void;
}

export const ToastContext = createContext<ToastContextValue>({
  notify: () => "",
  dismiss: () => {},
  showToast: () => {},
});
