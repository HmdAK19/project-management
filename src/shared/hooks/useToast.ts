import { useContext } from "react";
import { ToastContext } from "@/app/providers/toast/ToastContext";

export const useToast = () => {
  const { showToast } = useContext(ToastContext);
  return { showToast };
};
