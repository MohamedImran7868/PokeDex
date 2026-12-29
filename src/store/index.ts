import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { attachLocaleSync } from "@PokeI18n/syncLocale";
import { attachThemeSync } from "@PokeTheme/syncTheme";
import { pokemonApi } from "./services/pokemonApi";
import collectionsReducer from "./slices/collectionsSlice";
import favoritesReducer from "./slices/favoritesSlice";
import filtersReducer from "./slices/filtersSlice";
import localeReducer from "./slices/localeSlice";
import teamReducer from "./slices/teamSlice";
import themeReducer from "./slices/themeSlice";

export const store = configureStore({
  reducer: {
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    collections: collectionsReducer,
    favorites: favoritesReducer,
    filters: filtersReducer,
    locale: localeReducer,
    team: teamReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonApi.middleware),
});

setupListeners(store.dispatch);
attachLocaleSync(store);
attachThemeSync(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
