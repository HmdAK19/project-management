import { NAMESPACES } from "@app/i18n";
import { translate } from "@shared/utils";

export const sprintTaskMessage = (key: string) =>
  translate(NAMESPACES.tasks, key);

export const getSprintTaskErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;
