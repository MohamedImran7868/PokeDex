import type { Store } from "@reduxjs/toolkit";
import {
  systemPrefersDark,
  systemThemeChanged,
  type ThemeMode,
} from "@PokeStore/slices/themeSlice";

/** Keeps the page in step with the theme in the store, and the store with the device setting. */
export function attachThemeSync(store: Store<{ theme: { mode: ThemeMode } }>) {
  const apply = () => {
    document.documentElement.dataset.theme = store.getState().theme.mode;
  };
  apply();
  store.subscribe(apply);
  systemPrefersDark.addEventListener("change", (e) => {
    store.dispatch(systemThemeChanged(e.matches ? "dark" : "light"));
  });
}
