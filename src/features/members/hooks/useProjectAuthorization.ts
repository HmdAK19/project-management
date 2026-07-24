import { useMemo } from "react";

import { useAuth } from "@features/auth";
import { hasProjectPermission } from "@features/members/domain";
import { useProjectMembers } from "@features/members/hooks/useProjectMembers";
import type { ProjectPermission } from "@features/members/types";

export const useProjectAuthorization = (projectId: string) => {
  const { user } = useAuth();
  const membersQuery = useProjectMembers(projectId, { loadAll: true });
  const isSystemAdmin = user?.systemRole === "SYSTEM_ADMIN";
  const membership = useMemo(
    () =>
      membersQuery.data?.pages
        .flatMap((page) => page.data)
        .find((member) => member.userId === user?.id),
    [membersQuery.data, user?.id],
  );

  return {
    role: membership?.role,
    isSystemAdmin,
    isLoading: !isSystemAdmin && membersQuery.isLoading,
    can: (permission: ProjectPermission) =>
      isSystemAdmin || hasProjectPermission(membership?.role, permission),
  };
};
