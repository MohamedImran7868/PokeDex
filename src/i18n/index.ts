import { i18n } from "./setup";
import type { TranslationKey, TranslationOptions } from "./types";

export { i18n };
export { applyLocale } from "./applyLocale";
export { useAppTranslation } from "./hooks";
export * from "./constants";
export * from "./config";
export type { TranslationKey, TranslationOptions } from "./types";

/**
 * Resolve a label key to the current locale string.
 * Safe to call outside React components.
 */
export function getLabel(
  key: TranslationKey,
  options?: TranslationOptions
): string {
  return i18n.t(key, options);
}
