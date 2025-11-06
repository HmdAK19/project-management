import { useRegister } from "@features/auth/hooks";
import { useApiError } from "@shared/hooks/useApiError";
import { useToast } from "@shared/hooks/useToast";
import type { RegisterRequest } from "@features/auth/types";

export const useRegisterHandler = () => {
  const { showToast } = useToast();
  const { mutateAsync: register, isPending, isSuccess, error } = useRegister();

  useApiError(error);

  const registerUser = async (data: RegisterRequest) => {
    try {
      const { user } = await register(data);
      showToast(`کاربر ${user.email} با موفقیت ثبت شد.`, "success");
      return user;
    } catch {
      return null;
    }
  };

  return {
    registerUser,
    isLoading: isPending,
    error,
    isSuccess,
  };
};
