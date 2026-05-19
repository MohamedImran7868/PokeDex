import type { Store } from "@reduxjs/toolkit";
import type { AppLocale } from "./constants";
import { applyLocale } from "./applyLocale";

type LocaleRootState = {
  locale: { locale: AppLocale };
};

/**
 * Keeps i18next in sync when locale is changed via Redux (e.g. future language picker).
 */
export function attachLocaleSync(store: Store<LocaleRootState>): () => void {
  let previous = store.getState().locale.locale;

  return store.subscribe(() => {
    const next = store.getState().locale.locale;
    if (next === previous) return;
    previous = next;
    void applyLocale(next);
  });
}
