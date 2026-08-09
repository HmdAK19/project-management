import { useMemo } from "react";

import { useAuth } from "@features/auth";

import { hasProjectPermission } from "../domain";
import type { ProjectPermission } from "../types";
import { useProjectMembers } from "./";

export const useProjectAuthorization = (projectId: string) => {
  const { user, isAuthenticated } = useAuth();
  const membersQuery = useProjectMembers(projectId, {
    loadAll: true,
    enabled: isAuthenticated,
  });
  const membership = useMemo(
    () =>
      membersQuery.data?.pages
        .flatMap((page) => page.data)
        .find((member) => member.userId === user?.id),
    [membersQuery.data, user?.id],
  );

  return {
    role: membership?.role,
    membership,
    isLoading: membersQuery.isLoading,
    can: (permission: ProjectPermission) =>
      hasProjectPermission(membership?.role, permission),
  };
};
