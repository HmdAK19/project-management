import { projectEndpoints } from "./projectEndpoints";
import { authEndpoints } from "./authEndpoints";
import { boardEndpoints } from "./boardEndpoints";
import { columnEndpoints } from "./columnEndpoints";
import { taskEndpoints } from "./taskEndpoints";

export const ENDPOINTS = {
  AUTH: authEndpoints,
  PROJECTS: projectEndpoints,
  BOARDS: boardEndpoints,
  COLUMNS: columnEndpoints,
  TASKS: taskEndpoints,
};
