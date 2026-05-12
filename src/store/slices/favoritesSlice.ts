import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const STORAGE_KEY = "pokedex.favorites";

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function persist(list: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore quota errors
  }
}

interface FavoritesState {
  names: string[];
}

const initialState: FavoritesState = {
  names: loadFavorites(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const name = action.payload;
      const idx = state.names.indexOf(name);
      if (idx >= 0) {
        state.names.splice(idx, 1);
      } else {
        state.names.push(name);
      }
      persist(state.names);
    },
    clearFavorites: (state) => {
      state.names = [];
      persist(state.names);
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
