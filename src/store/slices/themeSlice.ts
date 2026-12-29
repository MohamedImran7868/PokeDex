import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

/** Also read by the inline script in index.html, which sets the theme before first paint. */
const STORAGE_KEY = "pokedex-theme";

function readStoredTheme(): ThemeMode | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

export const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
);

interface ThemeState {
  mode: ThemeMode;
  /** False until the visitor picks a theme; the device setting decides until then. */
  isChosen: boolean;
}

const stored = readStoredTheme();

const initialState: ThemeState = {
  mode: stored ?? (systemPrefersDark.matches ? "dark" : "light"),
  isChosen: stored !== null,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    themeToggled(state) {
      state.mode = state.mode === "dark" ? "light" : "dark";
      state.isChosen = true;
      try {
        localStorage.setItem(STORAGE_KEY, state.mode);
      } catch {
        // ignore storage errors
      }
    },
    systemThemeChanged(state, action: PayloadAction<ThemeMode>) {
      if (!state.isChosen) state.mode = action.payload;
    },
  },
});

export const { themeToggled, systemThemeChanged } = themeSlice.actions;
export default themeSlice.reducer;
