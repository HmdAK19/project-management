import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ActiveProjectState {
  activeProjectId: string | null;
}

const initialState: ActiveProjectState = {
  activeProjectId: null,
};

const activeProjectSlice = createSlice({
  name: "activeProject",
  initialState,
  reducers: {
    setActiveProjectId: (state, action: PayloadAction<string>) => {
      state.activeProjectId = action.payload;
    },
    clearActiveProject: (state) => {
      state.activeProjectId = null;
    },
  },
});

export const { setActiveProjectId, clearActiveProject } =
  activeProjectSlice.actions;
export const activeProjectReducer = activeProjectSlice.reducer;
