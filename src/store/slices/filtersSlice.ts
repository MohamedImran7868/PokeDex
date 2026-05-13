import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PokemonType } from "@PokeTypes/pokemon";

export type SortKey = "id-asc" | "id-desc" | "name-asc" | "name-desc";

interface FiltersState {
  search: string;
  types: PokemonType[];
  /** When set, grid shows only Pokémon in this user collection (`collections` slice). */
  collectionFilterId: string | null;
  /** When true, Pokédex grid shows only Pokémon in `favorites.favourites`. */
  favouritesOnly: boolean;
  sort: SortKey;
  generationLimit: number;
}

const initialState: FiltersState = {
  search: "",
  types: [],
  collectionFilterId: null,
  favouritesOnly: false,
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
    setCollectionFilterId: (state, action: PayloadAction<string | null>) => {
      state.collectionFilterId = action.payload;
    },
    toggleFavouritesOnly: (state) => {
      state.favouritesOnly = !state.favouritesOnly;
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
  setCollectionFilterId,
  toggleFavouritesOnly,
  setSort,
  setGenerationLimit,
  resetFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
