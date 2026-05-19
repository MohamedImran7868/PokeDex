import { createSlice } from "@reduxjs/toolkit";

interface LoadingState {
  pendingCount: number;
}

const initialState: LoadingState = {
  pendingCount: 0,
};

const loadingSlice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    loadingStarted(state) {
      state.pendingCount += 1;
    },
    loadingEnded(state) {
      state.pendingCount = Math.max(0, state.pendingCount - 1);
    },
  },
});

export const { loadingStarted, loadingEnded } = loadingSlice.actions;
export const selectIsLoading = (state: { loading: LoadingState }) =>
  state.loading.pendingCount > 0;

export default loadingSlice.reducer;
