import { useState } from "react";
import { useAuth } from "@features/auth/hooks";
import { useToast } from "@shared/hooks/useToast";
import type { ProjectFormValues } from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";
import { useCreateProject } from "@features/projects/hooks";

export const useCreateProjectHandler = () => {
  const { showToast } = useToast();
  const { mutateAsync: createProjectApi, isPending } = useCreateProject();
  const { user } = useAuth();
  const [error, setError] = useState<Error | ApiError | unknown | null>(null);

  const createProject = async (data: ProjectFormValues) => {
    try {
      if (!user?.id) {
        const error = new Error("کاربر احراز هویت نشده است");
        showToast(error.message, "error");

        setError(error);
        return;
      }

      const requestData = {
        name: data.name,
        description: data.description,
        ownerId: user.id,
      };
      await createProjectApi(requestData);
    } catch (error) {
      setError(error);
    }
  };

  return {
    createProject,
    isLoading: isPending,
    error,
  };
};
