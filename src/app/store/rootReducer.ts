import { combineReducers } from "@reduxjs/toolkit";

import { activeProjectReducer } from "@features/projects";
import { activeBoardReducer } from "@features/boards";

export const rootReducer = combineReducers({
  activeProject: activeProjectReducer,
  activeBoard: activeBoardReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
