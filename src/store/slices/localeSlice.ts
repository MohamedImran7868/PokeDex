import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  LOCALE_STORAGE_KEY,
  readStoredLocale,
  type AppLocale,
} from "@PokeI18n/constants";

interface LocaleState {
  locale: AppLocale;
}

const initialState: LocaleState = {
  locale: readStoredLocale(),
};

const localeSlice = createSlice({
  name: "locale",
  initialState,
  reducers: {
    setLocale(state, action: PayloadAction<AppLocale>) {
      state.locale = action.payload;
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, action.payload);
      } catch {
        /* ignore storage errors */
      }
    },
  },
});

export const { setLocale } = localeSlice.actions;
export default localeSlice.reducer;
