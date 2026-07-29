import { Button, Skeleton, Stack } from "@mui/material";
import { CalendarRange, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type { Sprint } from "@features/sprints/types";
import { EmptyView } from "@shared/components";
import { SprintCard } from "./SprintCard";
import { SprintTaskManager } from "./SprintTaskManager";

interface Props {
  activeSprint?: Sprint;
  busy: boolean;
  canManageSprints: boolean;
  canManageTasks: boolean;
  isLoading: boolean;
  projectId: string;
  sprints: Sprint[];
  visibleSprints: Sprint[];
  onComplete: (sprint: Sprint) => void;
  onCreate: () => void;
  onDelete: (sprint: Sprint) => void;
  onEdit: (sprint: Sprint) => void;
  onStart: (sprint: Sprint) => void;
}
export const SprintCollection = ({
  activeSprint,
  busy,
  canManageSprints,
  canManageTasks,
  isLoading,
  projectId,
  sprints,
  visibleSprints,
  onComplete,
  onCreate,
  onDelete,
  onEdit,
  onStart,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.sprints);
  if (isLoading)
    return (
      <Stack spacing={2}>
        {[1, 2, 3].map((item) => (
          <Skeleton key={item} variant="rounded" height={250} />
        ))}
      </Stack>
    );
  if (!visibleSprints.length)
    return (
      <EmptyView
        size="lg"
        icon={<CalendarRange />}
        title={sprints.length ? t("page.noFiltered") : t("page.empty")}
        description={
          sprints.length ? t("page.chooseFilter") : t("page.emptyDescription")
        }
        action={
          !sprints.length && canManageSprints ? (
            <Button
              variant="contained"
              startIcon={<Plus size={18} />}
              onClick={onCreate}
            >
              {t("page.plan")}
            </Button>
          ) : undefined
        }
      />
    );
  return (
    <Stack spacing={2}>
      {visibleSprints.map((sprint) => (
        <SprintCard
          key={sprint.id}
          sprint={sprint}
          canStart={!activeSprint}
          busy={busy}
          onEdit={canManageSprints ? () => onEdit(sprint) : undefined}
          onDelete={canManageSprints ? () => onDelete(sprint) : undefined}
          onStart={canManageSprints ? () => onStart(sprint) : undefined}
          onComplete={canManageSprints ? () => onComplete(sprint) : undefined}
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
  );
};
