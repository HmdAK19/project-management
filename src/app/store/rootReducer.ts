import { combineReducers } from "@reduxjs/toolkit";

import { activeBoardReducer } from "@features/boards/store";
import { activeProjectReducer } from "@features/projects/store";

export const rootReducer = combineReducers({
  activeProject: activeProjectReducer,
  activeBoard: activeBoardReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
