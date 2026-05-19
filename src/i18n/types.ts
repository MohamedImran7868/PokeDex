import type en from "./locales/en.json";

/** Union of all translation keys defined in `en.json`. */
export type TranslationKey = keyof typeof en;

export type TranslationOptions = Record<
  string,
  string | number | boolean | null | undefined
>;
