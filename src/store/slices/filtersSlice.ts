import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PokemonType } from "@/types/pokemon";

export type SortKey = "id-asc" | "id-desc" | "name-asc" | "name-desc";

interface FiltersState {
  search: string;
  types: PokemonType[];
  sort: SortKey;
  generationLimit: number;
}

const initialState: FiltersState = {
  search: "",
  types: [],
  sort: "id-asc",
  generationLimit: 151,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    toggleType: (state, action: PayloadAction<PokemonType>) => {
      const idx = state.types.indexOf(action.payload);
      if (idx >= 0) state.types.splice(idx, 1);
      else state.types.push(action.payload);
    },
    clearTypes: (state) => {
      state.types = [];
    },
    setSort: (state, action: PayloadAction<SortKey>) => {
      state.sort = action.payload;
    },
    setGenerationLimit: (state, action: PayloadAction<number>) => {
      state.generationLimit = action.payload;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setSearch,
  toggleType,
  clearTypes,
  setSort,
  setGenerationLimit,
  resetFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
