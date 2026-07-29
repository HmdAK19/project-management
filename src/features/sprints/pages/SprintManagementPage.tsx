import { useMemo, useState } from "react";

import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Box, Button, Chip, Tab, Tabs } from "@mui/material";
import { Rocket } from "lucide-react";

import { ErrorView } from "@shared/components";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import {
  CompleteSprintDialog,
  SprintCollection,
  SprintDialog,
  SprintManagementOverview,
} from "@features/sprints/components";
import {
  useCompleteSprint,
  useCreateSprint,
  useDeleteSprint,
  useSprints,
  useStartSprint,
  useUpdateSprint,
} from "@features/sprints/hooks";
import { sortSprints } from "@features/sprints/domain";
import type {
  Sprint,
  SprintFilter,
  SprintPayload,
  SprintStatus,
} from "@features/sprints/types";
import { useProjectAuthorization } from "@features/members";
import { NAMESPACES } from "@app/i18n";
import { componentStyles } from "./SprintManagementPage.styles";

const statusOrder: Record<SprintStatus, number> = {
  active: 0,
  future: 1,
  completed: 2,
};

export const SprintManagementPage = () => {
  const { t } = useTranslation(NAMESPACES.sprints);
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(projectId);
  const canManageSprints = authorization.can("sprint.manage");
  const canManageTasks = authorization.can("task.manage");
  const sprintsQuery = useSprints(projectId);
  const createSprint = useCreateSprint(projectId);
  const updateSprint = useUpdateSprint(projectId);
  const startSprint = useStartSprint(projectId);
  const completeSprint = useCompleteSprint(projectId);
  const deleteSprint = useDeleteSprint(projectId);

  const [filter, setFilter] = useState<SprintFilter>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSprint, setEditingSprint] = useState<Sprint | null>(null);
  const [completingSprint, setCompletingSprint] = useState<Sprint | null>(null);
  const [deletingSprint, setDeletingSprint] = useState<Sprint | null>(null);

  const sprints = useMemo(
    () =>
      sortSprints(sprintsQuery.data ?? []).sort(
        (left, right) => statusOrder[left.status] - statusOrder[right.status],
      ),
    [sprintsQuery.data],
  );
  const activeSprint = sprints.find((sprint) => sprint.status === "active");
  const futureSprints = sprints.filter((sprint) => sprint.status === "future");
  const visibleSprints =
    filter === "all"
      ? sprints
      : sprints.filter((sprint) => sprint.status === filter);
  const taskCount = sprints.reduce(
    (total, sprint) => total + sprint.tasks.length,
    0,
  );

  const openCreate = () => {
    setEditingSprint(null);
    setDialogOpen(true);
  };
  const submitSprint = (payload: SprintPayload) => {
    if (editingSprint) {
      updateSprint.mutate(
        { ...payload, id: editingSprint.id, status: editingSprint.status },
        { onSuccess: () => setDialogOpen(false) },
      );
    } else {
      createSprint.mutate(payload, { onSuccess: () => setDialogOpen(false) });
    }
  };
  const busy =
    createSprint.isPending ||
    updateSprint.isPending ||
    startSprint.isPending ||
    completeSprint.isPending ||
    deleteSprint.isPending;

  if (sprintsQuery.isError) {
    return (
      <ErrorView
        error={sprintsQuery.error}
        title={t("page.loadError")}
        action={
          <Button onClick={() => sprintsQuery.refetch()}>
            {t("page.retry")}
          </Button>
        }
      />
    );
  }

  return (
    <Box sx={componentStyles.root}>
      <SprintManagementOverview
        activeSprint={activeSprint}
        canManage={canManageSprints}
        futureCount={futureSprints.length}
        taskCount={taskCount}
        onCreate={openCreate}
      />

      <Box sx={componentStyles.allContainer}>
        <Tabs
          value={filter}
          onChange={(_event, value: SprintFilter) => setFilter(value)}
          variant="scrollable"
          allowScrollButtonsMobile
        >
          <Tab
            value="all"
            label={t("page.tabs.all", { count: sprints.length })}
          />
          <Tab
            value="active"
            label={t("page.tabs.active", { count: activeSprint ? 1 : 0 })}
          />
          <Tab
            value="future"
            label={t("page.tabs.future", { count: futureSprints.length })}
          />
          <Tab
            value="completed"
            label={t("page.tabs.completed", {
              count: sprints.filter((sprint) => sprint.status === "completed")
                .length,
            })}
          />
        </Tabs>
        {activeSprint && (
          <Chip
            icon={<Rocket size={15} />}
            label={t("page.inProgress")}
            color="success"
            sx={componentStyles.inProgressBadge}
          />
        )}
      </Box>

      <SprintCollection
        activeSprint={activeSprint}
        busy={busy}
        canManageSprints={canManageSprints}
        canManageTasks={canManageTasks}
        isLoading={sprintsQuery.isLoading}
        projectId={projectId}
        sprints={sprints}
        visibleSprints={visibleSprints}
        onCreate={openCreate}
        onEdit={(sprint) => {
          setEditingSprint(sprint);
          setDialogOpen(true);
        }}
        onDelete={setDeletingSprint}
        onStart={(sprint) => startSprint.mutate(sprint.id)}
        onComplete={setCompletingSprint}
      />

      <SprintDialog
        open={dialogOpen}
        projectId={projectId}
        sprint={editingSprint}
        loading={createSprint.isPending || updateSprint.isPending}
        onClose={() => setDialogOpen(false)}
        onSubmit={submitSprint}
      />
      <CompleteSprintDialog
        open={Boolean(completingSprint)}
        sprint={completingSprint}
        futureSprints={futureSprints.filter(
          (sprint) => sprint.id !== completingSprint?.id,
        )}
        loading={completeSprint.isPending}
        onClose={() => setCompletingSprint(null)}
        onConfirm={(moveToSprintId) =>
          completingSprint &&
          completeSprint.mutate(
            { sprintId: completingSprint.id, moveToSprintId },
            { onSuccess: () => setCompletingSprint(null) },
          )
        }
      />
      <ConfirmDialog
        open={Boolean(deletingSprint)}
        title={t("page.deleteTitle")}
        message={t("page.deleteMessage", { name: deletingSprint?.name ?? "" })}
        confirmText={t("page.deleteConfirm")}
        cancelText={t("page.cancel")}
        confirmColor="error"
        loading={deleteSprint.isPending}
        onClose={() => setDeletingSprint(null)}
        onConfirm={() =>
          deletingSprint &&
          deleteSprint.mutate(deletingSprint.id, {
            onSuccess: () => setDeletingSprint(null),
          })
        }
      />
    </Box>
  );
};
