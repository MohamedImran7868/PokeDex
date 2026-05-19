import i18n from "i18next";
import type { AppLocale } from "./constants";
import { localeToHtmlLang } from "./config";

/** Switch active language and update the document `lang` attribute. */
export async function applyLocale(locale: AppLocale): Promise<void> {
  await i18n.changeLanguage(locale);
  document.documentElement.lang = localeToHtmlLang(locale);
}
