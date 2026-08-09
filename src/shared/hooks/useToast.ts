import { useContext } from "react";

import { ToastContext } from "@app/providers";

export const useToast = () => {
  const { showToast } = useContext(ToastContext);
  return { showToast };
};
