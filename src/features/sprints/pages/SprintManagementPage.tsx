import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Chip,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  CalendarRange,
  CheckCircle2,
  CircleDot,
  Plus,
  Rocket,
} from "lucide-react";
import { EmptyView, ErrorView } from "@shared/components";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import {
  CompleteSprintDialog,
  SprintCard,
  SprintDialog,
  SprintTaskManager,
} from "@features/sprints/components";
import {
  useCompleteSprint,
  useCreateSprint,
  useDeleteSprint,
  useSprints,
  useStartSprint,
  useUpdateSprint,
} from "@features/sprints/hooks";
import { sortSprints } from "@features/sprints/domain/sprintMetrics";
import type {
  Sprint,
  SprintFilter,
  SprintPayload,
  SprintStatus,
} from "@features/sprints/types";
import { useProjectAuthorization } from "@features/members/hooks";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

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
          <Button onClick={() => sprintsQuery.refetch()}>{t("page.retry")}</Button>
        }
      />
    );
  }

  return (
    <Box sx={{ width: "100%", maxWidth: 1320, mx: "auto", pb: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          flexDirection: { xs: "column", sm: "row" },
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            {t("page.title")}
          </Typography>
          <Typography color="text.secondary">
            {t("page.description")}
          </Typography>
        </Box>
        {canManageSprints && (
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={openCreate}
          >
            {t("page.plan")}
          </Button>
        )}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 2,
          mb: 3,
        }}
      >
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CircleDot color="var(--mui-palette-success-main)" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t("page.activeSprint")}
              </Typography>
              <Typography fontWeight={700}>
                {activeSprint?.name ?? t("page.none")}
              </Typography>
            </Box>
          </Stack>
        </Card>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CalendarRange color="var(--mui-palette-primary-main)" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t("page.plannedNext")}
              </Typography>
              <Typography fontWeight={700}>
                {t("page.plannedCount", { count: futureSprints.length })}
              </Typography>
            </Box>
          </Stack>
        </Card>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CheckCircle2 color="var(--mui-palette-info-main)" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t("page.committedWork")}
              </Typography>
              <Typography fontWeight={700}>{t("page.taskCount", { count: taskCount })}</Typography>
            </Box>
          </Stack>
        </Card>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: 1,
          borderColor: "divider",
          mb: 2,
        }}
      >
        <Tabs
          value={filter}
          onChange={(_event, value: SprintFilter) => setFilter(value)}
          variant="scrollable"
          allowScrollButtonsMobile
        >
          <Tab value="all" label={t("page.tabs.all", { count: sprints.length })} />
          <Tab value="active" label={t("page.tabs.active", { count: activeSprint ? 1 : 0 })} />
          <Tab value="future" label={t("page.tabs.future", { count: futureSprints.length })} />
          <Tab
            value="completed"
            label={t("page.tabs.completed", { count: sprints.filter((sprint) => sprint.status === "completed").length })}
          />
        </Tabs>
        {activeSprint && (
          <Chip
            icon={<Rocket size={15} />}
            label={t("page.inProgress")}
            color="success"
            sx={{ display: { xs: "none", md: "flex" } }}
          />
        )}
      </Box>

      {sprintsQuery.isLoading ? (
        <Stack spacing={2}>
          {[1, 2, 3].map((item) => (
            <Skeleton key={item} variant="rounded" height={250} />
          ))}
        </Stack>
      ) : visibleSprints.length === 0 ? (
        <EmptyView
          size="lg"
          icon={<CalendarRange />}
          title={
            sprints.length
              ? t("page.noFiltered")
              : t("page.empty")
          }
          description={
            sprints.length
              ? t("page.chooseFilter")
              : t("page.emptyDescription")
          }
          action={
            !sprints.length && canManageSprints ? (
              <Button
                variant="contained"
                startIcon={<Plus size={18} />}
                onClick={openCreate}
              >
                {t("page.plan")}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <Stack spacing={2}>
          {visibleSprints.map((sprint) => (
            <SprintCard
              key={sprint.id}
              sprint={sprint}
              canStart={!activeSprint}
              busy={busy}
              onEdit={
                canManageSprints
                  ? () => {
                      setEditingSprint(sprint);
                      setDialogOpen(true);
                    }
                  : undefined
              }
              onDelete={
                canManageSprints ? () => setDeletingSprint(sprint) : undefined
              }
              onStart={
                canManageSprints
                  ? () => startSprint.mutate(sprint.id)
                  : undefined
              }
              onComplete={
                canManageSprints ? () => setCompletingSprint(sprint) : undefined
              }
              taskContent={
                <SprintTaskManager
                  projectId={projectId}
                  sprint={sprint}
                  sprints={sprints}
                  readOnly={!canManageTasks}
                />
              }
            />
          ))}
        </Stack>
      )}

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
