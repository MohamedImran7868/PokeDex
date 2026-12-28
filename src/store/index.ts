import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { attachLocaleSync } from "@PokeI18n/syncLocale";
import { pokemonApi } from "./services/pokemonApi";
import collectionsReducer from "./slices/collectionsSlice";
import favoritesReducer from "./slices/favoritesSlice";
import filtersReducer from "./slices/filtersSlice";
import localeReducer from "./slices/localeSlice";
import loadingReducer from "./slices/loadingSlice";
import teamReducer from "./slices/teamSlice";
import { loadingMiddleware } from "./middleware/loadingMiddleware";

export const store = configureStore({
  reducer: {
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    collections: collectionsReducer,
    favorites: favoritesReducer,
    filters: filtersReducer,
    locale: localeReducer,
    loading: loadingReducer,
    team: teamReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(pokemonApi.middleware)
      .concat(loadingMiddleware),
});

setupListeners(store.dispatch);
attachLocaleSync(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
