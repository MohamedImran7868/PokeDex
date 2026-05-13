import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Favourite } from "@PokeTypes/pokemon";

const STORAGE_KEY = "pokedex.favorites";

function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

function loadFavorites(): Favourite[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const out: Favourite[] = [];
    for (const item of parsed) {
      if (typeof item === "string") {
        const name = normalizeName(item);
        if (name) out.push({ name });
      } else if (
        item &&
        typeof item === "object" &&
        "name" in item &&
        typeof (item as Favourite).name === "string"
      ) {
        const name = normalizeName((item as Favourite).name);
        if (name) out.push({ name });
      }
    }
    return out;
  } catch {
    return [];
  }
}

function persist(list: Favourite[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore quota errors
  }
}

export function favouritesContain(favourites: Favourite[], name: string): boolean {
  const n = normalizeName(name);
  return favourites.some((f) => f.name === n);
}

interface FavoritesState {
  favourites: Favourite[];
}

const initialState: FavoritesState = {
  favourites: loadFavorites(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const name = normalizeName(action.payload);
      const idx = state.favourites.findIndex((f) => f.name === name);
      if (idx >= 0) {
        state.favourites.splice(idx, 1);
      } else {
        state.favourites.push({ name });
      }
      persist(state.favourites);
    },
    clearFavorites: (state) => {
      state.favourites = [];
      persist(state.favourites);
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
