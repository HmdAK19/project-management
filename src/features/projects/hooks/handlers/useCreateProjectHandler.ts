import { useAuth } from "@features/auth/hooks";
import { useToast } from "@shared/hooks/useToast";
import type { ProjectFormValues } from "@features/projects/types";
import { useCreateProject } from "@features/projects/hooks";

export const useCreateProjectHandler = () => {
  const { showToast } = useToast();
  const {
    mutateAsync: createProjectApi,
    isPending,
    isSuccess,
    error,
  } = useCreateProject();
  const { user } = useAuth();

  const createProject = async (data: ProjectFormValues) => {
    if (!user?.id) {
      showToast("کاربر احراز هویت نشده است", "error");
      return;
    }

    const requestData = {
      name: data.name,
      description: data.description,
      ownerId: user.id,
    };
    await createProjectApi(requestData);
  };

  return {
    createProject,
    isLoading: isPending,
    error,
    isSuccess,
  };
};
