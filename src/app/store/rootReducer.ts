import { combineReducers } from "@reduxjs/toolkit";
import { activeProjectReducer } from "@features/projects/store";
import { activeBoardReducer } from "@features/boards/store";

export const rootReducer = combineReducers({
  activeProject: activeProjectReducer,
  activeBoard: activeBoardReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
