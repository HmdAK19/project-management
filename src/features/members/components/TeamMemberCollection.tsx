import { Box, Skeleton } from "@mui/material";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type { ProjectMember, ProjectRole } from "@features/members/types";
import { EmptyView } from "@shared/components";
import { MemberCard } from "./MemberCard";
import { componentStyles } from "./TeamMemberCollection.styles";

interface Props {
  actorRole?: ProjectRole;
  busy: boolean;
  currentUserId?: string;
  isLoading: boolean;
  isOwner: boolean;
  members: ProjectMember[];
  totalMemberCount: number;
  onRemove: (member: ProjectMember) => void;
  onRoleChange: (memberId: string, role: ProjectRole) => void;
  onTransferOwnership: (member: ProjectMember) => void;
}

const canManageMember = (
  actorRole: ProjectRole | undefined,
  memberRole: ProjectRole,
) =>
  actorRole === "OWNER"
    ? memberRole !== "OWNER"
    : actorRole === "ADMIN" &&
      (memberRole === "MEMBER" || memberRole === "VIEWER");

export const TeamMemberCollection = ({
  actorRole,
  busy,
  currentUserId,
  isLoading,
  isOwner,
  members,
  totalMemberCount,
  onRemove,
  onRoleChange,
  onTransferOwnership,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.members);

  if (isLoading) {
    return (
      <Box sx={componentStyles.memberGrid}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Skeleton key={item} variant="rounded" height={210} />
        ))}
      </Box>
    );
  }

  if (!members.length) {
    return (
      <EmptyView
        size="lg"
        icon={<Users />}
        title={totalMemberCount ? t("empty.filteredTitle") : t("empty.title")}
        description={
          totalMemberCount
            ? t("empty.filteredDescription")
            : t("empty.description")
        }
      />
    );
  }

  return (
    <Box sx={componentStyles.memberGrid}>
      {members.map((member) => {
        const canManage =
          member.userId !== currentUserId &&
          canManageMember(actorRole, member.role);

        return (
          <MemberCard
            key={member.id}
            member={member}
            disabled={busy || !canManage}
            canTransferOwnership={isOwner}
            canAssignAdmin={isOwner}
            onRoleChange={(role) => onRoleChange(member.id, role)}
            onRemove={() => onRemove(member)}
            onTransferOwnership={() => onTransferOwnership(member)}
          />
        );
      })}
    </Box>
  );
};
