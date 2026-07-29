import { useMemo, useState } from "react";

import { Box, Button, InputAdornment, TextField } from "@mui/material";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useAuth } from "@features/auth";
import {
  AddMemberDialog,
  TeamMemberCollection,
  TeamMemberMetrics,
  TeamMembersHeader,
} from "@features/members/components";
import {
  filterMembers,
  getMemberMetrics,
  getUsersAvailableForProject,
} from "@features/members/domain";
import {
  useAddProjectMember,
  useAvailableUsers,
  useProjectMembers,
  useRemoveProjectMember,
  useTransferProjectOwnership,
  useUpdateMemberRole,
} from "@features/members/hooks";
import type { ProjectMember } from "@features/members/types";
import {
  ConfirmDialog,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";
import { componentStyles } from "./TeamMembersPage.styles";

export const TeamMembersPage = () => {
  const { t } = useTranslation(NAMESPACES.members);
  const { projectId = "" } = useParams<{ projectId: string }>();
  const { user } = useAuth();
  const membersQuery = useProjectMembers(projectId);
  const usersQuery = useAvailableUsers(projectId);
  const add = useAddProjectMember(projectId);
  const update = useUpdateMemberRole(projectId);
  const remove = useRemoveProjectMember(projectId);
  const transfer = useTransferProjectOwnership(projectId);
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [removing, setRemoving] = useState<ProjectMember | null>(null);
  const [newOwner, setNewOwner] = useState<ProjectMember | null>(null);

  const members = useMemo(
    () => membersQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [membersQuery.data],
  );
  const actorRole = members.find((member) => member.userId === user?.id)?.role;
  const available = useMemo(
    () => getUsersAvailableForProject(usersQuery.data ?? [], members),
    [members, usersQuery.data],
  );
  const visible = useMemo(
    () => filterMembers(members, query),
    [members, query],
  );
  const metrics = useMemo(() => getMemberMetrics(members), [members]);
  const isOwner = actorRole === "OWNER";
  const busy =
    add.isPending || update.isPending || remove.isPending || transfer.isPending;

  if (membersQuery.isError) {
    return (
      <ErrorView
        error={membersQuery.error}
        title={t("loadError")}
        action={
          <Button onClick={() => membersQuery.refetch()}>{t("retry")}</Button>
        }
      />
    );
  }

  return (
    <Box sx={componentStyles.root}>
      <TeamMembersHeader
        isOwner={isOwner}
        onAddMember={() => setDialogOpen(true)}
      />
      <TeamMemberMetrics
        administrators={metrics.administrators}
        members={metrics.members}
        openAssignments={metrics.openAssignments}
      />
      <TextField
        size="small"
        placeholder={t("search")}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={17} />
              </InputAdornment>
            ),
          },
        }}
        sx={componentStyles.searchField}
      />
      <TeamMemberCollection
        actorRole={actorRole}
        busy={busy}
        currentUserId={user?.id}
        isLoading={membersQuery.isLoading}
        isOwner={isOwner}
        members={visible}
        totalMemberCount={members.length}
        onRemove={setRemoving}
        onRoleChange={(memberId, role) => update.mutate({ memberId, role })}
        onTransferOwnership={setNewOwner}
      />
      <InfiniteScrollTrigger
        hasNextPage={membersQuery.hasNextPage}
        isFetchingNextPage={membersQuery.isFetchingNextPage}
        onLoadMore={() => void membersQuery.fetchNextPage()}
        label={t("loadMore")}
      />
      <AddMemberDialog
        open={dialogOpen}
        users={available}
        loading={add.isPending}
        canAssignAdmin={isOwner}
        onClose={() => setDialogOpen(false)}
        onAdd={(userId, role) =>
          add.mutate(
            { userId, role },
            { onSuccess: () => setDialogOpen(false) },
          )
        }
      />
      <ConfirmDialog
        open={Boolean(removing)}
        title={t("removeDialog.title")}
        message={t("removeDialog.message", {
          name: removing?.user.name ?? t("removeDialog.fallbackName"),
        })}
        confirmText={t("removeDialog.confirm")}
        cancelText={t("removeDialog.cancel")}
        confirmColor="error"
        loading={remove.isPending}
        onClose={() => setRemoving(null)}
        onConfirm={() =>
          removing &&
          remove.mutate(removing.id, {
            onSuccess: () => setRemoving(null),
          })
        }
      />
      <ConfirmDialog
        open={Boolean(newOwner)}
        title={t("transferDialog.title")}
        message={t("transferDialog.message", {
          name: newOwner?.user.name ?? t("transferDialog.fallbackName"),
        })}
        confirmText={t("transferDialog.confirm")}
        cancelText={t("removeDialog.cancel")}
        loading={transfer.isPending}
        onClose={() => setNewOwner(null)}
        onConfirm={() =>
          newOwner &&
          transfer.mutate(newOwner.id, {
            onSuccess: () => setNewOwner(null),
          })
        }
      />
    </Box>
  );
};
