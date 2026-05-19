/** BCP-47 style codes used by i18next and Redux locale state. */
export type AppLocale = "en" | "ms" | "zh" | "ta";

export const DEFAULT_LOCALE: AppLocale = "en";

export const LOCALE_STORAGE_KEY = "pokedex-locale";

export const SUPPORTED_LOCALES = [
  { code: "en" as const, label: "English", nativeLabel: "English" },
  { code: "ms" as const, label: "Malay", nativeLabel: "Bahasa Melayu" },
  { code: "zh" as const, label: "Chinese", nativeLabel: "中文" },
  { code: "ta" as const, label: "Tamil", nativeLabel: "தமிழ்" },
] as const;

export function isAppLocale(value: string): value is AppLocale {
  return SUPPORTED_LOCALES.some((l) => l.code === value);
}

export function readStoredLocale(): AppLocale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isAppLocale(stored)) return stored;
  } catch {
    /* private browsing / blocked storage */
  }
  return DEFAULT_LOCALE;
}
