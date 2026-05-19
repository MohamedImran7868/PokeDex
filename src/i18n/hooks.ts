import { useCallback } from "react";
import { useTranslation as useI18nextTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { setLocale } from "@PokeStore/slices/localeSlice";
import { applyLocale } from "./applyLocale";
import type { AppLocale } from "./constants";
import type { TranslationKey, TranslationOptions } from "./types";

/**
 * Typed translation hook. Use `t("LblPokemon")` in components when wiring UI.
 */
export function useAppTranslation() {
  const { i18n, ready } = useI18nextTranslation();
  const locale = useAppSelector((s) => s.locale.locale);
  const dispatch = useAppDispatch();

  const t = useCallback(
    (key: TranslationKey, options?: TranslationOptions) =>
      i18n.t(key, options),
    [i18n]
  );

  const changeLocale = useCallback(
    async (next: AppLocale) => {
      dispatch(setLocale(next));
      await applyLocale(next);
    },
    [dispatch]
  );

  return {
    t,
    locale,
    ready,
    changeLocale,
    i18n,
  };
}
