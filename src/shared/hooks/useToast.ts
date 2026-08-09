import { useContext } from "react";

import { ToastContext } from "@app/providers";

export const useToast = () => {
  return useContext(ToastContext);
};
