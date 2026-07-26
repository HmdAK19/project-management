import type { Sprint } from "@features/sprints/types";

export const completeSprintOptimistically = (
  sprints: Sprint[],
  completedSprintId: string,
  targetSprintId?: string,
): Sprint[] => {
  const completedSprint = sprints.find(({ id }) => id === completedSprintId);
  const unfinishedTasks =
    completedSprint?.tasks.filter(({ status }) => status !== "done") ?? [];

  return sprints.map((sprint) => {
    if (sprint.id === completedSprintId) {
      return {
        ...sprint,
        status: "completed",
        tasks: targetSprintId
          ? sprint.tasks.filter(({ status }) => status === "done")
          : sprint.tasks,
        updatedAt: new Date().toISOString(),
      };
    }

    if (targetSprintId && sprint.id === targetSprintId) {
      return {
        ...sprint,
        tasks: [
          ...sprint.tasks,
          ...unfinishedTasks.map((task) => ({
            ...task,
            sprintId: targetSprintId,
          })),
        ],
        updatedAt: new Date().toISOString(),
      };
    }

    return sprint;
  });
};
