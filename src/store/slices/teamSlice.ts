import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const STORAGE_KEY = "pokedex.team";
export const TEAM_SIZE = 6;

function loadTeam(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const names = parsed.filter((n): n is string => typeof n === "string");
    return [...new Set(names)].slice(0, TEAM_SIZE);
  } catch {
    return [];
  }
}

function persist(names: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(names));
  } catch {
    // ignore quota errors
  }
}

const teamSlice = createSlice({
  name: "team",
  initialState: { names: loadTeam() },
  reducers: {
    addToTeam(state, action: PayloadAction<string>) {
      if (state.names.length >= TEAM_SIZE) return;
      if (state.names.includes(action.payload)) return;
      state.names.push(action.payload);
      persist(state.names);
    },
    removeFromTeam(state, action: PayloadAction<string>) {
      state.names = state.names.filter((n) => n !== action.payload);
      persist(state.names);
    },
    clearTeam(state) {
      state.names = [];
      persist(state.names);
    },
  },
});

export const { addToTeam, removeFromTeam, clearTeam } = teamSlice.actions;
export default teamSlice.reducer;
