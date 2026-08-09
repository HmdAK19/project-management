import { combineReducers } from "@reduxjs/toolkit";

import { activeBoardReducer } from "@features/boards";
import { activeProjectReducer } from "@features/projects";

export const rootReducer = combineReducers({
  activeProject: activeProjectReducer,
  activeBoard: activeBoardReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
