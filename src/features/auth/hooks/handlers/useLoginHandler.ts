import { useToast } from "@shared/hooks/useToast";
import type { LoginRequest } from "@features/auth/types";
import { useAuth } from "@features/auth/hooks";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { isApiError } from "@/shared/api/utils";

export const useLoginHandler = () => {
  const { showToast } = useToast();
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();

  const loginUser = async (data: LoginRequest) => {
    try {
      await login(data);
      navigate(ROUTES.PROJECTS, { replace: true });
    } catch (error) {
      if (isApiError(error)) showToast(error.message, "error");
    }
  };

  return {
    loginUser,
    isLoading,
    error,
  };
};
