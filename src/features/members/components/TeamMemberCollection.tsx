import { Skeleton } from "@mui/material";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import {
  EmptyView,
  InfiniteScrollTrigger,
  VirtualGrid,
} from "@shared/components";

import type { ProjectMember, ProjectRole } from "../types";
import { MemberCard } from "./MemberCard";

interface Props {
  actorRole?: ProjectRole;
  busy: boolean;
  currentUserId?: string;
  isLoading: boolean;
  isOwner: boolean;
  members: ProjectMember[];
  totalMemberCount: number;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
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
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onRemove,
  onRoleChange,
  onTransferOwnership,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.members);

  const MemberSkeletons = ({ count }: { count: number }) =>
    Array.from({ length: count }, (_, index) => (
      <Skeleton key={index} variant="rounded" height={210} />
    ));

  if (isLoading)
    return (
      <VirtualGrid
        data={members}
        columns={{ xs: 1, sm: 2, lg: 3 }}
        skeletons={MemberSkeletons}
        isLoading
        renderItem={() => null}
      />
    );

  if (!members.length) {
    return (
      <>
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
        <InfiniteScrollTrigger
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          onLoadMore={onLoadMore}
          label={t("loadMore")}
        />
      </>
    );
  }

  return (
    <VirtualGrid
      data={members}
      columns={{ xs: 1, sm: 2, lg: 3 }}
      skeletons={MemberSkeletons}
      getItemKey={(member) => member.id}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      loadMore={onLoadMore}
      ariaLabel={t("title")}
      renderItem={(member) => {
        const canManage =
          member.userId !== currentUserId &&
          canManageMember(actorRole, member.role);

        return (
          <MemberCard
            member={member}
            disabled={busy || !canManage}
            canTransferOwnership={isOwner}
            canAssignAdmin={isOwner}
            onRoleChange={(role) => onRoleChange(member.id, role)}
            onRemove={() => onRemove(member)}
            onTransferOwnership={() => onTransferOwnership(member)}
          />
        );
      }}
    />
  );
};
