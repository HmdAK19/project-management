import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ActiveBoardState {
  byProjectId: Record<string, string>;
}

const initialState: ActiveBoardState = { byProjectId: {} };

const activeBoardSlice = createSlice({
  name: "activeBoard",
  initialState,
  reducers: {
    setActiveBoard: (
      state,
      action: PayloadAction<{ projectId: string; boardId: string }>,
    ) => {
      state.byProjectId[action.payload.projectId] = action.payload.boardId;
    },
    clearActiveBoard: (state, action: PayloadAction<string>) => {
      delete state.byProjectId[action.payload];
    },
  },
});

export const { clearActiveBoard, setActiveBoard } = activeBoardSlice.actions;
export const activeBoardReducer = activeBoardSlice.reducer;
