import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PokemonCollection } from "@PokeTypes/collections";

const STORAGE_KEY = "pokedex.collections.v1";

function newId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `c_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function normalizePokemonName(name: string): string {
  return name.trim().toLowerCase();
}

function loadState(): PokemonCollection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const out: PokemonCollection[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const o = item as Record<string, unknown>;
      if (typeof o.id !== "string" || typeof o.name !== "string") continue;
      const rawNames = Array.isArray(o.pokemonNames)
        ? o.pokemonNames.filter((n): n is string => typeof n === "string")
        : [];
      const seen = new Set<string>();
      const names: string[] = [];
      for (const n of rawNames) {
        const norm = normalizePokemonName(n);
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        names.push(norm);
      }
      out.push({ id: o.id, name: o.name.trim() || "Untitled", pokemonNames: names });
    }
    return out;
  } catch {
    return [];
  }
}

function persist(list: PokemonCollection[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // quota
  }
}

interface CollectionsState {
  collections: PokemonCollection[];
}

const initialState: CollectionsState = {
  collections: loadState(),
};

const collectionsSlice = createSlice({
  name: "collections",
  initialState,
  reducers: {
    createCollection: (state, action: PayloadAction<{ name: string }>) => {
      const label = action.payload.name.trim();
      if (!label) return;
      state.collections.push({
        id: newId(),
        name: label,
        pokemonNames: [],
      });
      persist(state.collections);
    },
    createCollectionWithPokemon: (
      state,
      action: PayloadAction<{ collectionName: string; pokemonName: string }>
    ) => {
      const label = action.payload.collectionName.trim();
      const pn = normalizePokemonName(action.payload.pokemonName);
      if (!label || !pn) return;
      state.collections.push({
        id: newId(),
        name: label,
        pokemonNames: [pn],
      });
      persist(state.collections);
    },
    renameCollection: (
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) => {
      const c = state.collections.find((x) => x.id === action.payload.id);
      if (!c) return;
      const next = action.payload.name.trim();
      if (!next) return;
      c.name = next;
      persist(state.collections);
    },
    deleteCollection: (state, action: PayloadAction<string>) => {
      state.collections = state.collections.filter((c) => c.id !== action.payload);
      persist(state.collections);
    },
    addPokemonToCollection: (
      state,
      action: PayloadAction<{ collectionId: string; pokemonName: string }>
    ) => {
      const c = state.collections.find((x) => x.id === action.payload.collectionId);
      if (!c) return;
      const n = normalizePokemonName(action.payload.pokemonName);
      if (!n || c.pokemonNames.includes(n)) return;
      c.pokemonNames.push(n);
      persist(state.collections);
    },
    removePokemonFromCollection: (
      state,
      action: PayloadAction<{ collectionId: string; pokemonName: string }>
    ) => {
      const c = state.collections.find((x) => x.id === action.payload.collectionId);
      if (!c) return;
      const n = normalizePokemonName(action.payload.pokemonName);
      c.pokemonNames = c.pokemonNames.filter((x) => x !== n);
      persist(state.collections);
    },
    togglePokemonInCollection: (
      state,
      action: PayloadAction<{ collectionId: string; pokemonName: string }>
    ) => {
      const c = state.collections.find((x) => x.id === action.payload.collectionId);
      if (!c) return;
      const n = normalizePokemonName(action.payload.pokemonName);
      if (!n) return;
      const idx = c.pokemonNames.indexOf(n);
      if (idx >= 0) c.pokemonNames.splice(idx, 1);
      else c.pokemonNames.push(n);
      persist(state.collections);
    },
    /** Replace ordered list (e.g. after drag-and-drop reorder). */
    setCollectionPokemonOrder: (
      state,
      action: PayloadAction<{ collectionId: string; pokemonNames: string[] }>
    ) => {
      const c = state.collections.find((x) => x.id === action.payload.collectionId);
      if (!c) return;
      c.pokemonNames = action.payload.pokemonNames.map(normalizePokemonName);
      persist(state.collections);
    },
  },
});

export const {
  createCollection,
  createCollectionWithPokemon,
  renameCollection,
  deleteCollection,
  addPokemonToCollection,
  removePokemonFromCollection,
  togglePokemonInCollection,
  setCollectionPokemonOrder,
} = collectionsSlice.actions;

export default collectionsSlice.reducer;

export function pokemonInCollection(
  collection: PokemonCollection,
  pokemonName: string
): boolean {
  return collection.pokemonNames.includes(normalizePokemonName(pokemonName));
}
