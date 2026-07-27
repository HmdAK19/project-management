import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Chip,
  InputAdornment,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Crown, Search, ShieldCheck, UserPlus, Users } from "lucide-react";

import { useAuth } from "@features/auth";
import { AddMemberDialog, MemberCard } from "@features/members/components";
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
import type { ProjectMember, ProjectRole } from "@features/members/types";
import {
  ConfirmDialog,
  EmptyView,
  ErrorView,
  InfiniteScrollTrigger,
} from "@shared/components";

const canManageMember = (
  actorRole: ProjectRole | undefined,
  memberRole: ProjectRole,
) =>
  actorRole === "OWNER"
    ? memberRole !== "OWNER"
    : actorRole === "ADMIN" &&
      (memberRole === "MEMBER" || memberRole === "VIEWER");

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
    <Box sx={{ width: "100%", maxWidth: 1320, mx: "auto", pb: 4 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        gap={2}
        sx={{ mb: 2.5 }}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography component="h1" variant="h4" fontWeight={850}>
              {t("title")}
            </Typography>
            <Chip
              size="small"
              icon={isOwner ? <Crown size={13} /> : <ShieldCheck size={13} />}
              label={isOwner ? t("owner") : t("admin")}
              color={isOwner ? "primary" : "default"}
            />
          </Stack>
          <Typography color="text.secondary">{t("description")}</Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<UserPlus size={18} />}
          onClick={() => setDialogOpen(true)}
        >
          {t("add")}
        </Button>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 1.5,
          mb: 2.5,
        }}
      >
        {[
          {
            label: t("metrics.members"),
            value: metrics.members,
            icon: <Users />,
          },
          {
            label: t("metrics.admins"),
            value: metrics.administrators,
            icon: <ShieldCheck />,
          },
          {
            label: t("metrics.assignments"),
            value: metrics.openAssignments,
            icon: <UserPlus />,
          },
        ].map((metric) => (
          <Card
            key={metric.label}
            variant="outlined"
            sx={{ p: 2, borderRadius: 3 }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ color: "primary.main", display: "flex" }}>
                {metric.icon}
              </Box>
              <Box>
                <Typography variant="h6" lineHeight={1} fontWeight={850}>
                  {metric.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {metric.label}
                </Typography>
              </Box>
            </Stack>
          </Card>
        ))}
      </Box>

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
        sx={{ width: { xs: "100%", sm: 320 }, mb: 2 }}
      />

      {membersQuery.isLoading ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Skeleton key={item} variant="rounded" height={210} />
          ))}
        </Box>
      ) : visible.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {visible.map((member) => {
            const canManage =
              member.userId !== user?.id &&
              canManageMember(actorRole, member.role);
            return (
              <MemberCard
                key={member.id}
                member={member}
                disabled={busy || !canManage}
                canTransferOwnership={isOwner}
                canAssignAdmin={isOwner}
                onRoleChange={(role) =>
                  update.mutate({ memberId: member.id, role })
                }
                onRemove={() => setRemoving(member)}
                onTransferOwnership={() => setNewOwner(member)}
              />
            );
          })}
        </Box>
      ) : (
        <EmptyView
          size="lg"
          icon={<Users />}
          title={members.length ? t("empty.filteredTitle") : t("empty.title")}
          description={
            members.length
              ? t("empty.filteredDescription")
              : t("empty.description")
          }
        />
      )}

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
